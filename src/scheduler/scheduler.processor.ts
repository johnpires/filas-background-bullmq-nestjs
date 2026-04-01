import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Job } from 'bullmq';
import { Logger } from '@nestjs/common';
import { QUEUES } from '../common/constants';

@Processor(QUEUES.SCHEDULER)
export class SchedulerProcessor extends WorkerHost {
  private readonly logger = new Logger(SchedulerProcessor.name);

  async process(job: Job): Promise<any> {
    this.logger.log(`Executando cron: ${job.name}`);
    return { executed: true, at: new Date().toISOString() };
  }
}
