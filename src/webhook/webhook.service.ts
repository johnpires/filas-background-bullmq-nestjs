import { Injectable, Logger } from '@nestjs/common';
import { InjectQueue } from '@nestjs/bullmq';
import { Queue } from 'bullmq';
import { QUEUES } from '../common/constants';

interface WebhookJobData {
  url: string;
  event: string;
  payload: Record<string, any>;
  secret?: string;
  headers?: Record<string, string>;
}

@Injectable()
export class WebhookService {
  private readonly logger = new Logger(WebhookService.name);

  constructor(@InjectQueue(QUEUES.WEBHOOK) private webhookQueue: Queue) {}

  async dispatch(data: WebhookJobData) {
    const job = await this.webhookQueue.add('dispatch', data, {
      attempts: 5,
      backoff: { type: 'exponential', delay: 2000 },
    });
    return { jobId: job.id };
  }

  async dispatchToAll(endpoints: string[], event: string, payload: object) {
    const jobs = endpoints.map((url) => ({
      name: 'dispatch',
      data: { url, event, payload },
      opts: {
        attempts: 3,
        backoff: { type: 'exponential' as const, delay: 1000 },
      },
    }));
    const result = await this.webhookQueue.addBulk(jobs);
    this.logger.log(`${result.length} webhooks enfileirados`);
    return { queued: result.length };
  }
}
