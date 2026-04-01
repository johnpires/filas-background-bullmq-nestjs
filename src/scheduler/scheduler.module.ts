import { Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bullmq';
import { SchedulerService } from './scheduler.service';
import { SchedulerProcessor } from './scheduler.processor';
import { QUEUES } from '../common/constants';

@Module({
  imports: [BullModule.registerQueue({ name: QUEUES.SCHEDULER })],
  providers: [SchedulerService, SchedulerProcessor],
})
export class SchedulerModule {}
