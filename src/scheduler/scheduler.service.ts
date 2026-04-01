import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { InjectQueue } from '@nestjs/bullmq';
import { Queue } from 'bullmq';
import { QUEUES } from '../common/constants';

@Injectable()
export class SchedulerService implements OnModuleInit {
  private readonly logger = new Logger(SchedulerService.name);

  constructor(@InjectQueue(QUEUES.SCHEDULER) private schedulerQueue: Queue) {}

  async onModuleInit() {
    await this.setupCronJobs();
  }

  private async setupCronJobs() {
    // Relatório diário às 8h
    await this.schedulerQueue.add(
      'daily-report',
      { type: 'sales' },
      { repeat: { pattern: '0 8 * * *' }, removeOnComplete: 5 },
    );

    // Sincronizar a cada 15 min
    await this.schedulerQueue.add(
      'sync-data',
      {},
      { repeat: { every: 15 * 60 * 1000 } },
    );

    this.logger.log('Cron jobs registrados');
  }
}
