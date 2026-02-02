import { NestFactory } from '@nestjs/core';
import { AppModule } from './core/app.module';
import { Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const config = app.get(ConfigService);

  const logger = new Logger();

  app.enableCors({
    origin: config.getOrThrow<string>('CORS').split(','),
    credentials: true,
  });

  const port = config.getOrThrow<number>('PORT');
  const host = config.getOrThrow<string>('HOST');

  await app.listen(port);

  logger.log(`🚀 Gateway started: ${host}`);
  logger.log(`📜 Swagger: ${host}/docs`);
}
bootstrap();
