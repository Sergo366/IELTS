import { createApp } from './app';

async function bootstrap() {
  const port = Number(process.env.PORT ?? 3000);
  const host = process.env.HOST ?? '127.0.0.1';
  if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error('Invalid PORT');
  const app = await createApp();
  await app.listen(port, host);
  console.log(`IELTS Studio listening on ${await app.getUrl()}`);
}

void bootstrap();
