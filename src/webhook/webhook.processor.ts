import { Processor, WorkerHost, OnWorkerEvent } from '@nestjs/bullmq';
import { Job } from 'bullmq';
import { Logger } from '@nestjs/common';
import axios, { AxiosError } from 'axios';
import * as crypto from 'crypto';
import { QUEUES } from '../common/constants';

interface WebhookJobData {
  url: string;
  event: string;
  payload: Record<string, any>;
  secret?: string;
  headers?: Record<string, string>;
}

@Processor(QUEUES.WEBHOOK, { concurrency: 10 })
export class WebhookProcessor extends WorkerHost {
  private readonly logger = new Logger(WebhookProcessor.name);

  async process(job: Job<WebhookJobData>): Promise<any> {
    const { url, event, payload, secret, headers } = job.data;

    const signature = secret
      ? this.generateSignature(JSON.stringify(payload), secret)
      : undefined;

    try {
      const response = await axios.post(url, payload, {
        timeout: 10000,
        headers: {
          'Content-Type': 'application/json',
          'X-Webhook-Event': event,
          'X-Webhook-Attempt': job.attemptsMade.toString(),
          ...(signature && { 'X-Webhook-Signature': signature }),
          ...headers,
        },
      });

      this.logger.log(`✅ Webhook: ${event} → ${url} [${response.status}]`);
      return { status: response.status, url, event, sentAt: new Date().toISOString() };
    } catch (error) {
      const axiosError = error as AxiosError;
      const statusCode = axiosError.response?.status;

      if (statusCode && statusCode >= 400 && statusCode < 500) {
        this.logger.warn(`Webhook rejeitado (${statusCode}) — sem retry: ${url}`);
        const err = new Error(`HTTP ${statusCode}: ${axiosError.message}`);
        (err as any).unrecoverable = true;
        throw err;
      }

      throw new Error(`Falha no webhook (${statusCode || 'network'}): ${axiosError.message}`);
    }
  }

  private generateSignature(payload: string, secret: string): string {
    return crypto.createHmac('sha256', secret).update(payload).digest('hex');
  }

  @OnWorkerEvent('failed')
  onFailed(job: Job<WebhookJobData>, error: Error) {
    this.logger.error(
      `Webhook falhou após ${job.attemptsMade} tentativas: ${job.data.url} — ${error.message}`,
    );
  }
}
