import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Job } from 'bullmq';
import { Logger } from '@nestjs/common';
import { QUEUES } from '../common/constants';

@Processor(QUEUES.IMAGE, { concurrency: 2 })
export class ImageProcessor extends WorkerHost {
  private readonly logger = new Logger(ImageProcessor.name);

  async process(job: Job): Promise<any> {
    this.logger.log(`Processando imagem: ${job.name}`);
    // Ver aula 3.2 para implementação completa com Sharp
    return { processed: true };
  }
}
