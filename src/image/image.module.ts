import { Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bullmq';
import { MulterModule } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { ImageService } from './image.service';
import { ImageProcessor } from './image.processor';
import { ImageController } from './image.controller';
import { QUEUES } from '../common/constants';

@Module({
  imports: [
    BullModule.registerQueue({ name: QUEUES.IMAGE }),
    MulterModule.register({
      storage: diskStorage({
        destination: './uploads/originals',
        filename: (_, file, cb) => cb(null, `${Date.now()}-${file.originalname}`),
      }),
    }),
  ],
  providers: [ImageService, ImageProcessor],
  controllers: [ImageController],
  exports: [ImageService],
})
export class ImageModule {}
