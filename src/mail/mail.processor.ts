import { Processor, WorkerHost, OnWorkerEvent } from '@nestjs/bullmq';
import { Job } from 'bullmq';
import { Logger } from '@nestjs/common';
import { QUEUES } from '../common/constants';

@Processor(QUEUES.EMAIL, { concurrency: 5 })
export class MailProcessor extends WorkerHost {
  private readonly logger = new Logger(MailProcessor.name);

  async process(job: Job): Promise<any> {
    this.logger.log(`Processando job ${job.id} [${job.name}] tentativa ${job.attemptsMade + 1}`);

    switch (job.name) {
      case 'send-welcome':
        return this.handleWelcomeEmail(job);
      case 'send-order-confirmation':
        return this.handleOrderConfirmation(job);
      case 'send-reset-password':
        return this.handleResetPassword(job);
      case 'newsletter':
        return this.handleNewsletter(job);
      default:
        throw new Error(`Job desconhecido: ${job.name}`);
    }
  }

  private async handleWelcomeEmail(job: Job) {
    const { to, name } = job.data;
    // Substituir por nodemailer em produção
    this.logger.log(`Enviando e-mail de boas-vindas para ${to}`);
    await this.delay(300);
    return { success: true, to, name, sentAt: new Date().toISOString() };
  }

  private async handleOrderConfirmation(job: Job) {
    const { to, orderId } = job.data;
    await job.updateProgress(25);
    this.logger.log(`Confirmação do pedido ${orderId} para ${to}`);
    await this.delay(500);
    await job.updateProgress(100);
    return { success: true, orderId, to };
  }

  private async handleResetPassword(job: Job) {
    const { email } = job.data;
    this.logger.log(`Reset de senha para ${email}`);
    await this.delay(200);
    return { success: true, email };
  }

  private async handleNewsletter(job: Job) {
    const { to } = job.data;
    await this.delay(100);
    return { success: true, to };
  }

  private delay(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  @OnWorkerEvent('completed')
  onCompleted(job: Job) {
    this.logger.log(`✅ Job ${job.id} [${job.name}] concluído`);
  }

  @OnWorkerEvent('failed')
  onFailed(job: Job, error: Error) {
    this.logger.error(
      `❌ Job ${job.id} [${job.name}] falhou (tentativa ${job.attemptsMade}): ${error.message}`,
    );
  }
}
