import { NestFactory } from '@nestjs/core';
import { AppModule } from './core/app.module';
import { Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const config = app.get(ConfigService);

  const logger = new Logger();

  app.enableCors({
    origin: config.getOrThrow<string>('CORS').split(','),
    credentials: true,
  });

  //SWAGGER
  const projectName = config.getOrThrow<string>('PROJECT_NAME');
  const projectVersion = config.getOrThrow<string>('PROJECT_VERSION');

  const swaggerConfig = new DocumentBuilder()
    .setTitle(`${projectName} - project API`)
    .setDescription(`API Gateway for ${projectName} microservices`)
    .setVersion(projectVersion)
    .addBearerAuth()
    .build();

  const swaggerDocument = SwaggerModule.createDocument(app, swaggerConfig);
  SwaggerModule.setup('/docs', app, swaggerDocument, {
    yamlDocumentUrl: '/openapi.yaml',
    jsonDocumentUrl: 'jsonapi.json',
  });

  //APP
  const port = config.getOrThrow<number>('PORT');
  const host = config.getOrThrow<string>('HOST');

  await app.listen(port);

  logger.log(`🚀 Gateway started: ${host}`);
  logger.log(`📜 Swagger: ${host}/docs`);
}
bootstrap();
