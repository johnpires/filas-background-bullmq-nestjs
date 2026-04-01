import { Controller, Post, Get, Body, Param } from '@nestjs/common';
import { MailService } from './mail.service';
import { SendMailDto } from './dto/send-mail.dto';

@Controller('mail')
export class MailController {
  constructor(private readonly mailService: MailService) {}

  @Post('welcome')
  sendWelcome(@Body() dto: SendMailDto) {
    return this.mailService.sendWelcomeEmail(dto);
  }

  @Post('newsletter')
  sendNewsletter(@Body() body: { emails: string[] }) {
    return this.mailService.scheduleBulkNewsletter(body.emails);
  }

  @Get('status/:jobId')
  getStatus(@Param('jobId') jobId: string) {
    return this.mailService.getJobStatus(jobId);
  }

  @Get('stats')
  getStats() {
    return this.mailService.getQueueStats();
  }
}
