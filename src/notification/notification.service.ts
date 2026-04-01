import { Injectable } from '@nestjs/common';
import { InjectQueue } from '@nestjs/bullmq';
import { Queue } from 'bullmq';
import { QUEUES } from '../common/constants';

@Injectable()
export class NotificationService {
  constructor(@InjectQueue(QUEUES.NOTIFICATION) private notifQueue: Queue) {}

  async sendPushNotification(subscription: any, title: string, body: string, url?: string) {
    const job = await this.notifQueue.add('push-notification', { subscription, title, body, url }, {
      attempts: 2,
    });
    return { jobId: job.id };
  }

  async sendSms(to: string, message: string) {
    const job = await this.notifQueue.add('sms', { to, message }, { attempts: 3 });
    return { jobId: job.id };
  }
}
