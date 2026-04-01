import { Test, TestingModule } from '@nestjs/testing';
import { Job } from 'bullmq';
import { MailProcessor } from './mail.processor';

const mockJob = (name: string, data: any): Partial<Job> => ({
  id: 'test-job-1',
  name,
  data,
  attemptsMade: 0,
  opts: { attempts: 3 },
  queueName: 'email',
  updateProgress: jest.fn(),
  log: jest.fn(),
});

describe('MailProcessor', () => {
  let processor: MailProcessor;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [MailProcessor],
    }).compile();

    processor = module.get<MailProcessor>(MailProcessor);
  });

  describe('process()', () => {
    it('deve processar job send-welcome', async () => {
      const job = mockJob('send-welcome', {
        to: 'user@test.com',
        name: 'João',
        subject: 'Bem-vindo',
        body: '',
      }) as Job;

      const result = await processor.process(job);

      expect(result.success).toBe(true);
      expect(result.to).toBe('user@test.com');
    });

    it('deve lançar erro para job desconhecido', async () => {
      const job = mockJob('job-inexistente', {}) as Job;

      await expect(processor.process(job)).rejects.toThrow(
        'Job desconhecido: job-inexistente',
      );
    });

    it('deve processar send-order-confirmation e atualizar progresso', async () => {
      const job = mockJob('send-order-confirmation', {
        to: 'user@test.com',
        orderId: 'ORDER-123',
        total: 197.0,
        subject: '',
        body: '',
      }) as Job;

      const result = await processor.process(job);

      expect(result.success).toBe(true);
      expect(result.orderId).toBe('ORDER-123');
      expect(job.updateProgress).toHaveBeenCalledWith(25);
      expect(job.updateProgress).toHaveBeenCalledWith(100);
    });
  });
});
