import { Module } from '@nestjs/common';
import { CadastroController } from './cadastro.controller';
import { CadastroService } from './cadastro.service';
// E preciso importando o PrismaModule
import { PrismaModule } from 'src/prisma/prisma.module';

@Module({
//Importar PrismaModule para o BackEnd poder ter Acesso 
//em todos modulos que deseja acesso ao banco deve ser adicionado o modulo Prisma 
  imports: [PrismaModule],
  controllers: [CadastroController],
  providers: [CadastroService]
})
export class CadastroModule {}
