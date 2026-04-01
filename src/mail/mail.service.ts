import { Injectable, Logger } from '@nestjs/common';
import { InjectQueue } from '@nestjs/bullmq';
import { Queue } from 'bullmq';
import { SendMailDto } from './dto/send-mail.dto';
import { QUEUES, JOB_NAMES, EMAIL_PRIORITY } from '../common/constants';

@Injectable()
export class MailService {
  private readonly logger = new Logger(MailService.name);

  constructor(@InjectQueue(QUEUES.EMAIL) private readonly emailQueue: Queue) {}

  async sendWelcomeEmail(data: SendMailDto) {
    const job = await this.emailQueue.add(JOB_NAMES.EMAIL.WELCOME, data, {
      priority: EMAIL_PRIORITY.NORMAL,
    });
    this.logger.log(`Job de boas-vindas adicionado: ${job.id}`);
    return { jobId: job.id, status: 'queued' };
  }

  async sendPasswordReset(email: string, token: string) {
    const job = await this.emailQueue.add(
      JOB_NAMES.EMAIL.RESET_PASSWORD,
      { email, token },
      {
        priority: EMAIL_PRIORITY.CRITICAL,
        attempts: 5,
        jobId: `reset-${email}`,
      },
    );
    return { jobId: job.id, status: 'queued' };
  }

  async sendOrderConfirmation(data: SendMailDto & { orderId: string }) {
    const job = await this.emailQueue.add(
      JOB_NAMES.EMAIL.ORDER_CONFIRMATION,
      data,
      { priority: EMAIL_PRIORITY.HIGH },
    );
    return { jobId: job.id, status: 'queued' };
  }

  async scheduleBulkNewsletter(emails: string[]) {
    const jobs = emails.map((email, i) => ({
      name: JOB_NAMES.EMAIL.NEWSLETTER,
      data: { to: email, subject: 'Newsletter', body: '', name: '' },
      opts: {
        priority: EMAIL_PRIORITY.LOW,
        delay: i * 50,
        attempts: 2,
      },
    }));
    const result = await this.emailQueue.addBulk(jobs);
    return { queued: result.length };
  }

  async getJobStatus(jobId: string) {
    const job = await this.emailQueue.getJob(jobId);
    if (!job) return { status: 'not-found' };
    const state = await job.getState();
    return {
      id: job.id,
      state,
      data: job.data,
      processedOn: job.processedOn,
      finishedOn: job.finishedOn,
      failedReason: job.failedReason,
    };
  }

  async getQueueStats() {
    const [waiting, active, completed, failed, delayed] = await Promise.all([
      this.emailQueue.getWaitingCount(),
      this.emailQueue.getActiveCount(),
      this.emailQueue.getCompletedCount(),
      this.emailQueue.getFailedCount(),
      this.emailQueue.getDelayedCount(),
    ]);
    return { waiting, active, completed, failed, delayed };
  }
}
