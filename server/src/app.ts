import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import type { NestExpressApplication } from '@nestjs/platform-express';
import { rateLimit } from 'express-rate-limit';
import helmet from 'helmet';
import { join } from 'node:path';
import { AppModule } from './app.module';

export async function createApp(limit = 180) {
  const app = await NestFactory.create<NestExpressApplication>(AppModule, {
    bodyParser: false,
    logger: ['error', 'warn'],
  });
  app.setGlobalPrefix('api');
  app.disable('x-powered-by');
  app.use(helmet({
    contentSecurityPolicy: { directives: {
      "default-src": ["'self'"],
      "script-src": ["'self'"],
      "style-src": ["'self'"],
      "frame-ancestors": ["'none'"],
      "upgrade-insecure-requests": null,
    } },
    strictTransportSecurity: false,
  }));
  app.use('/api', rateLimit({
    windowMs: 60_000, limit, standardHeaders: 'draft-7', legacyHeaders: false,
    message: { statusCode: 429, message: 'Too many requests' },
  }));
  app.useStaticAssets(join(__dirname, '../../client/dist'), { dotfiles: 'ignore' });
  app.enableShutdownHooks();
  return app;
}
