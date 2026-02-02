import { INestApplication } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { DocumentBuilder, OpenAPIObject, SwaggerModule } from '@nestjs/swagger';

export function getSwaggerConfig(app: INestApplication, config: ConfigService): OpenAPIObject {
  const projectName = config.getOrThrow<string>('PROJECT_NAME');
  const projectVersion = config.getOrThrow<string>('PROJECT_VERSION');

  const swaggerConfig = new DocumentBuilder()
    .setTitle(`${projectName} - project API`)
    .setDescription(`API Gateway for ${projectName} microservices`)
    .setVersion(projectVersion)
    .addBearerAuth()
    .build();

  return SwaggerModule.createDocument(app, swaggerConfig);
}
