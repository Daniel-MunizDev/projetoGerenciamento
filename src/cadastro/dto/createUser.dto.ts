import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, MinLength } from "class-validator";

export class CreateUserDto {
  @ApiProperty({ description: 'Nome completo do paciente', minLength: 5 })
  @IsNotEmpty({ message: 'O nome é obrigatório' })
  @MinLength(5, { message: 'O nome deve ter no mínimo 5 caracteres' })
  nome_paciente: string;

  @ApiProperty({ description: 'Telefone do paciente (com DDD)', minLength: 11 })
  @IsNotEmpty({ message: 'O telefone é obrigatório' })
  @MinLength(11, { message: 'O telefone deve conter no mínimo 11 caracteres' })
  telefone: string;

  @ApiProperty({ description: 'Cidade onde o paciente reside' })
  @IsNotEmpty({ message: 'O nome da cidade é obrigatório' })
  cidade: string;

  @ApiProperty({ description: 'Sexo do paciente' })
  @IsNotEmpty({ message: 'Sexo obrigatório' })
  sexo: string;

  @ApiProperty({ description: 'ID do exame associado ao paciente' })
  @IsNotEmpty({ message: 'Id_exame obrigatório' })
  id_exame: string;

  @ApiProperty({ description: 'Data de nascimento do paciente' })
  @IsNotEmpty({ message: 'Data de nascimento obrigatória' })
  data_nascimento: string;

  @ApiProperty({ description: 'Data de cadastro do paciente' })
  @IsNotEmpty({ message: 'Data de cadastro obrigatória' })
  data_cadastro: string;

  @ApiProperty({ description: 'Protocolo de atendimento' })
  @IsNotEmpty({ message: 'Protocolo_id obrigatório' })
  protocolo_id: string;

  @ApiProperty({ description: 'Número do Cartão Nacional do SUS' })
  @IsNotEmpty({ message: 'Cartão do SUS obrigatório' })
  cartao_sus: string;
}
