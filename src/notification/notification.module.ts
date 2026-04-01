import { Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bullmq';
import { NotificationService } from './notification.service';
import { NotificationProcessor } from './notification.processor';
import { QUEUES } from '../common/constants';

@Module({
  imports: [BullModule.registerQueue({ name: QUEUES.NOTIFICATION })],
  providers: [NotificationService, NotificationProcessor],
  exports: [NotificationService],
})
export class NotificationModule {}
