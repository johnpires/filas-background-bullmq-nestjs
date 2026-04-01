import { Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bullmq';
import { MailService } from './mail.service';
import { MailProcessor } from './mail.processor';
import { MailController } from './mail.controller';
import { QUEUES } from '../common/constants';

@Module({
  imports: [
    BullModule.registerQueue({
      name: QUEUES.EMAIL,
      defaultJobOptions: {
        attempts: 3,
        backoff: { type: 'exponential', delay: 1000 },
        removeOnComplete: 50,
        removeOnFail: { age: 7 * 24 * 3600 },
      },
    }),
  ],
  providers: [MailService, MailProcessor],
  controllers: [MailController],
  exports: [MailService],
})
export class MailModule {}
