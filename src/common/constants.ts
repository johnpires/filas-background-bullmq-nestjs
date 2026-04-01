export const QUEUES = {
  EMAIL: 'email',
  IMAGE: 'image',
  REPORT: 'report',
  WEBHOOK: 'webhook',
  NOTIFICATION: 'notification',
  SCHEDULER: 'scheduler',
} as const;

export const JOB_NAMES = {
  EMAIL: {
    WELCOME: 'send-welcome',
    RESET_PASSWORD: 'send-reset-password',
    ORDER_CONFIRMATION: 'send-order-confirmation',
    NEWSLETTER: 'newsletter',
    TRIAL_EXPIRING: 'trial-expiring',
  },
  IMAGE: {
    RESIZE: 'image-resize',
    WATERMARK: 'image-watermark',
  },
  REPORT: {
    SALES: 'generate-sales-report',
  },
  WEBHOOK: {
    DISPATCH: 'dispatch',
  },
  NOTIFICATION: {
    PUSH: 'push-notification',
    SMS: 'sms',
  },
  SCHEDULER: {
    DAILY_REPORT: 'daily-report',
    SYNC_DATA: 'sync-data',
    WEEKLY_CLEANUP: 'weekly-cleanup',
  },
} as const;

export const EMAIL_PRIORITY = {
  CRITICAL: 1,
  HIGH: 2,
  NORMAL: 5,
  LOW: 10,
} as const;
