import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { CoreModule } from './core/core.module';

async function bootstrap() {
  const app = await NestFactory.create(CoreModule, { rawBody: true });

  app.setGlobalPrefix('api');

  app.useGlobalPipes(new ValidationPipe());

  app.enableCors({
    origin: [
      'http://localhost:5174',
      'http://localhost:5173',
      'http://localhost:3000',
      'http://127.0.0.1:4545',
      'http://0.0.0.0:8080',
      'http://0.0.0.0:8765',
      // 'http://172.16.16.138:8080',
      'http://172.16.16.138:8765',
      'http://172.16.16.222',
      'http://172.0.0.1:8765',
      '*',
    ],
    credentials: true,
  });

  // await app.listen(process.env.PORT ?? 3000);
  await app.listen(4000);
  // await app.listen(4000, '172.16.16.1');
  // await app.listen(4000, '172.16.16.1');
}
bootstrap();
