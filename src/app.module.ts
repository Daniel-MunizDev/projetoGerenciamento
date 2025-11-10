import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CadastroModule } from './cadastro/cadastro.module';
import { FuncionariosModule } from './funcionarios/funcionarios.module';

@Module({
  imports: [CadastroModule, FuncionariosModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
