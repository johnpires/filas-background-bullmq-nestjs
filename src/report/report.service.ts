import { Injectable } from '@nestjs/common';
import { InjectQueue } from '@nestjs/bullmq';
import { Queue } from 'bullmq';
import { QUEUES } from '../common/constants';

@Injectable()
export class ReportService {
  constructor(@InjectQueue(QUEUES.REPORT) private reportQueue: Queue) {}

  async requestSalesReport(data: any) {
    const job = await this.reportQueue.add('generate-sales-report', data, {
      attempts: 2,
      removeOnComplete: { age: 7 * 24 * 3600 },
    });
    return { jobId: job.id, message: 'Relatório sendo gerado...' };
  }
}
