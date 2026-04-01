import { Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bullmq';
import { ReportService } from './report.service';
import { ReportProcessor } from './report.processor';
import { QUEUES } from '../common/constants';

@Module({
  imports: [BullModule.registerQueue({ name: QUEUES.REPORT })],
  providers: [ReportService, ReportProcessor],
  exports: [ReportService],
})
export class ReportModule {}
