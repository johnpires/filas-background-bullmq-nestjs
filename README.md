# Processamento de Filas em Background com BullMQ + Redis + NestJS

[![NestJS](https://img.shields.io/badge/NestJS-10.x-E0234E?style=flat&logo=nestjs)](https://nestjs.com)
[![BullMQ](https://img.shields.io/badge/BullMQ-5.x-C0392B?style=flat)](https://docs.bullmq.io)
[![Redis](https://img.shields.io/badge/Redis-7.x-DC382D?style=flat&logo=redis)](https://redis.io)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=flat&logo=typescript)](https://www.typescriptlang.org)
[![Docker](https://img.shields.io/badge/Docker-24.x-2496ED?style=flat&logo=docker)](https://docker.com)

Sistema completo de processamento de filas em background com BullMQ, Redis e NestJS. Inclui filas para e-mail, processamento de imagens, geração de PDFs, webhooks, notificações push/SMS e cron jobs.

---

## Tecnologias

- **NestJS** — Framework principal
- **BullMQ** — Engine de filas (evolução do Bull)
- **Redis** — Broker de mensagens e armazenamento das filas
- **Bull Board** — Dashboard visual das filas
- **Nodemailer** — Envio de e-mails
- **Sharp** — Processamento de imagens
- **Puppeteer** — Geração de PDFs
- **Jest** — Testes unitários
- **Docker Compose** — Ambiente de desenvolvimento e produção

---

## Pré-requisitos

- Node.js 20+
- Docker e Docker Compose
- npm ou pnpm

---

## Instalação e Setup

### 1. Clonar e instalar dependências

```bash
git clone https://github.com/destinodev/filas-background-bullmq-nestjs.git
cd filas-background-bullmq-nestjs
npm install
```

### 2. Configurar variáveis de ambiente

```bash
cp .env.example .env
```

Edite o `.env` com suas configurações (veja a seção de variáveis abaixo).

### 3. Subir o Redis com Docker

```bash
docker compose up -d redis
```

Verificar se está rodando:

```bash
docker ps
# Deve mostrar: bullmq-redis Up...

docker exec -it bullmq-redis redis-cli ping
# Resposta: PONG
```

### 4. Iniciar a aplicação

```bash
# Desenvolvimento (com watch mode)
npm run start:dev

# Produção
npm run build
npm run start:prod
```

A aplicação estará disponível em: `http://localhost:3000`

Dashboard de filas: `http://localhost:3000/admin/queues`

---

## Estrutura do Projeto

```
src/
├── app.module.ts
├── main.ts
├── common/
│   ├── bull.config.ts        # Configuração global do BullMQ
│   └── constants.ts          # Nomes de filas e jobs
├── mail/
│   ├── mail.module.ts
│   ├── mail.service.ts       # Producer de e-mails
│   ├── mail.processor.ts     # Worker de e-mails
│   ├── mail.controller.ts    # Endpoints de teste
│   └── dto/send-mail.dto.ts
├── image/
│   ├── image.module.ts
│   ├── image.service.ts
│   ├── image.processor.ts    # Redimensiona com Sharp
│   └── image.controller.ts
├── report/
│   ├── report.module.ts
│   ├── report.service.ts
│   └── report.processor.ts  # Gera PDFs com Puppeteer
├── webhook/
│   ├── webhook.module.ts
│   ├── webhook.service.ts
│   └── webhook.processor.ts # Dispara webhooks com retry
├── notification/
│   ├── notification.module.ts
│   ├── notification.service.ts
│   └── notification.processor.ts # Push + SMS
├── scheduler/
│   ├── scheduler.module.ts
│   └── scheduler.processor.ts    # Cron jobs
├── bull-board/
│   └── bull-board.module.ts  # Dashboard UI
├── metrics/
│   └── queue-metrics.service.ts  # Prometheus
├── health/
│   └── queue-health.indicator.ts # Health check
└── workers/
    └── email.worker.ts       # Worker dedicado (opcional)
```

---

## Variáveis de Ambiente

| Variável | Descrição | Padrão |
|----------|-----------|--------|
| `NODE_ENV` | Ambiente de execução | `development` |
| `PORT` | Porta da aplicação | `3000` |
| `REDIS_HOST` | Host do Redis | `localhost` |
| `REDIS_PORT` | Porta do Redis | `6379` |
| `REDIS_PASSWORD` | Senha do Redis (obrigatório em prod) | — |
| `SMTP_HOST` | Servidor SMTP | — |
| `SMTP_PORT` | Porta SMTP | `587` |
| `SMTP_USER` | Usuário SMTP | — |
| `SMTP_PASS` | Senha SMTP | — |
| `ETHEREAL_USER` | Usuário Ethereal (dev) | — |
| `ETHEREAL_PASS` | Senha Ethereal (dev) | — |
| `VAPID_EMAIL` | E-mail para Web Push | — |
| `VAPID_PUBLIC_KEY` | Chave pública VAPID | — |
| `VAPID_PRIVATE_KEY` | Chave privada VAPID | — |
| `TWILIO_ACCOUNT_SID` | SID da conta Twilio | — |
| `TWILIO_AUTH_TOKEN` | Token de auth Twilio | — |
| `TWILIO_PHONE_NUMBER` | Número Twilio (E.164) | — |
| `SLACK_WEBHOOK_URL` | URL do webhook Slack (alertas) | — |
| `BULL_BOARD_API_KEY` | Chave para acessar o dashboard | — |

---

## Como Executar

### Enviar e-mail via fila

```bash
curl -X POST http://localhost:3000/mail/welcome \
  -H "Content-Type: application/json" \
  -d '{"to": "user@example.com", "subject": "Bem-vindo!", "body": "Olá!", "name": "João"}'
```

### Fazer upload de imagem para processamento

```bash
curl -X POST http://localhost:3000/images/upload \
  -F "file=@minha-foto.jpg"
```

### Verificar status de um job

```bash
curl http://localhost:3000/mail/status/1
```

### Acessar o Bull Board

```bash
# Com autenticação
curl -H "X-Admin-Key: minha-chave" http://localhost:3000/admin/queues

# Ou no navegador com o header configurado
```

---

## Rodando os Testes

```bash
# Testes unitários
npm run test

# Com cobertura
npm run test:cov

# Watch mode
npm run test:watch

# E2E
npm run test:e2e
```

---

## Deploy com Docker

```bash
# Desenvolvimento
docker compose up -d

# Produção
docker compose -f docker-compose.prod.yml up -d
```

---

## Curso Completo

Este projeto faz parte do curso **Processamento de Filas em Background com BullMQ + Redis + NestJS** disponível em:

👉 **[destinodev.com/cursos/filas-background-bullmq-nestjs](https://destinodev.com/cursos/filas-background-bullmq-nestjs)**

---

## Licença

MIT
