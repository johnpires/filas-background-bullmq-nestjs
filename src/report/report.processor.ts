import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Job } from 'bullmq';
import { Logger } from '@nestjs/common';
import { QUEUES } from '../common/constants';

@Processor(QUEUES.REPORT, { concurrency: 1 })
export class ReportProcessor extends WorkerHost {
  private readonly logger = new Logger(ReportProcessor.name);

  async process(job: Job): Promise<any> {
    this.logger.log(`Gerando relatório: ${job.name}`);
    // Ver aula 3.3 para implementação completa com Puppeteer
    return { generated: true, filename: `report-${Date.now()}.pdf` };
  }
}
