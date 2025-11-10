//main.ts
//Importando o Método ValidationPIpe
import { BadRequestException, ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const config = new DocumentBuilder()
    .setTitle('API Cadastro e Funcionários')
    .setDescription('Documentação das rotas da API')
    .setVersion('1.0')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);

  //Validação Global
  //habilitando para validação global
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,//remove campos não definidos no DTO
    forbidNonWhitelisted: true,//erro se vier campo extra
    transform: true,//transforma tipos automaticamente tipo string -> Date
    exceptionFactory: (erros) => {
      //aqui você pesonalisa a resposta
      const formattederrors = erros.map((err) => ({
        field: err.property,
        errors: Object.values(err.constraints || {}),
      }));
      return new BadRequestException({
        status: 400,
        message: formattederrors,
      })
    }

  }));

  //Adicione o tratamento do CORS 
  //Habiloitando CORS para evitar bloqueios pelo navegadores 
  app.enableCors({
    origin: 'http://localhost:3000', //URL do frontend Next.js
    //verifique o IP ou qual porta está rodando o seu 
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
    credentials: true,
  }),


    await app.listen(3030);
  console.log(`Rodando o BackEnd (API) na porta: 3030`);
}
bootstrap();
