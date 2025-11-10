import { Module } from '@nestjs/common';
import { FuncionariosController } from './funcionarios.controller';
import { FuncionariosService } from './funcionarios.service';
//Importando o PrismaModule
import { PrismaModule } from 'src/prisma/prisma.module';
@Module({
  ///importando o PrismaModule para o BanckEnd poder ter acesso
  //em todos os modulos que deseja acesso ao banco deve ser adicionado o modulo do Prisma
  imports: [PrismaModule],
  controllers: [FuncionariosController],
  providers: [FuncionariosService]
})
export class FuncionariosModule { }
