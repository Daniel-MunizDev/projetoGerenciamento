"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const common_1 = require("@nestjs/common");
const core_1 = require("@nestjs/core");
const swagger_1 = require("@nestjs/swagger");
const app_module_1 = require("./app.module");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    const config = new swagger_1.DocumentBuilder()
        .setTitle('API Cadastro e Funcionários')
        .setDescription('Documentação das rotas da API')
        .setVersion('1.0')
        .build();
    const document = swagger_1.SwaggerModule.createDocument(app, config);
    swagger_1.SwaggerModule.setup('api', app, document);
    app.useGlobalPipes(new common_1.ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
        exceptionFactory: (erros) => {
            const formattederrors = erros.map((err) => ({
                field: err.property,
                errors: Object.values(err.constraints || {}),
            }));
            return new common_1.BadRequestException({
                status: 400,
                message: formattederrors,
            });
        }
    }));
    app.enableCors({
        origin: 'http://localhost:3000',
        methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
        credentials: true,
    }),
        await app.listen(3030);
    console.log(`Rodando o BackEnd (API) na porta: 3030`);
}
bootstrap();
//# sourceMappingURL=main.js.map