import { Injectable } from '@nestjs/common';
import { InjectQueue } from '@nestjs/bullmq';
import { Queue } from 'bullmq';
import { QUEUES } from '../common/constants';

@Injectable()
export class ImageService {
  constructor(@InjectQueue(QUEUES.IMAGE) private imageQueue: Queue) {}

  async processImage(file: Express.Multer.File) {
    const job = await this.imageQueue.add('image-resize', {
      inputPath: file.path,
      filename: file.originalname,
      sizes: [
        { width: 150, height: 150, suffix: 'thumbnail' },
        { width: 800, height: 600, suffix: 'medium' },
        { width: 1920, height: 1080, suffix: 'large' },
      ],
    });
    return { jobId: job.id, status: 'queued' };
  }
}
