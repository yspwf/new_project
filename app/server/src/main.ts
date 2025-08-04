import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
// import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';

import * as cors from 'cors';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.use(cors());
  // const config = new DocumentBuilder()
  //   .setTitle('Nest Example')
  //   .setDescription('The Nest API description')
  //   .setVersion('1.0')
  //   .addTag('Nest')
  //   .build()
 
  // const document = SwaggerModule.createDocument(app, config)
  // SwaggerModule.setup('api', app, document)

  // const config = new DocumentBuilder()
  //   .setTitle('API 文档')
  //   .setDescription('系统接口文档')
  //   .setVersion('1.0')
  //   .addTag('Nest')
  //   // .addBearerAuth(
  //   //   {
  //   //     type: 'http',
  //   //     scheme: 'bearer',
  //   //     bearerFormat: 'JWT',
  //   //     in: 'header',
  //   //     name: 'Authorization',
  //   //   } // 支持 Bearer Token 认证
  //   //  )  // 这里的配置项可以为空
  //   .build();

  // const document = SwaggerModule.createDocument(app, config);
  // SwaggerModule.setup('/api-docs', app, document);

  await app.listen(3000);
}
bootstrap();
