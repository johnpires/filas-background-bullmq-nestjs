import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Job } from 'bullmq';
import { Logger } from '@nestjs/common';
import { QUEUES } from '../common/constants';

@Processor(QUEUES.NOTIFICATION, { concurrency: 20 })
export class NotificationProcessor extends WorkerHost {
  private readonly logger = new Logger(NotificationProcessor.name);

  async process(job: Job): Promise<any> {
    this.logger.log(`Enviando notificação: ${job.name}`);
    // Ver aula 3.5 para implementação completa com Web Push + Twilio
    return { sent: true };
  }
}
