import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsOptional, MinLength } from "class-validator";

export class CreateFuncionarioDTO {

    @ApiProperty({
        description: 'Nome completo do funcionário (opcional)',
        minLength: 5,
        required: false,
    })
    @IsOptional()
    @MinLength(5, { message: 'O nome deve ter no mínimo 5 caracteres' })
    nome_funcionario?: string;

    @ApiProperty({
        description: 'Especialidade médica do funcionário',
        minLength: 3,
    })
    @IsNotEmpty({ message: 'Especialidade médica obrigatória' })
    @MinLength(3, { message: 'Favor colocar sua especialidade médica' })
    especialidade_medica: string;

    @ApiProperty({
        description: 'Nome completo do médico responsável',
        minLength: 8,
    })
    @IsNotEmpty({ message: 'Nome do médico responsável obrigatório' })
    @MinLength(8, { message: 'Informe nome e sobrenome do médico responsável' })
    medico_responsavel: string;

    @ApiProperty({
        description: 'Número do CRM do médico',
        minLength: 6,
    })
    @IsNotEmpty({ message: 'CRM obrigatório' })
    @MinLength(6, { message: 'Digite os 6 dígitos do CRM' })
    crm: string;
}
