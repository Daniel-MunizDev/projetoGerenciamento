import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsOptional, MinLength } from "class-validator";

export class UpdateFuncionariosDto {
    @ApiProperty({
        description: 'Nome completo do funcionário',
        minLength: 4,
    })
    @IsNotEmpty({ message: 'O nome não pode ser vazio' })
    @MinLength(4, { message: 'O nome deve ter no mínimo 4 caracteres' })
    nome_funcionario: string;

    @ApiProperty({
        description: 'Nome completo do médico responsável',
        minLength: 4,
    })
    @IsNotEmpty({ message: 'O nome do médico responsável é obrigatório' })
    @MinLength(4, { message: 'O nome deve ter no mínimo 4 caracteres' })
    medico_responsavel: string;

    @ApiProperty({
        description: 'Especialidade médica do responsável',
        minLength: 5,
    })
    @IsNotEmpty({ message: 'Informe a especialidade do médico responsável' })
    @MinLength(5, { message: 'Deve conter ao menos 5 caracteres' })
    especialidade_medica: string;

    @ApiProperty({
        description: 'CRM do médico (campo opcional)',
        minLength: 6,
        required: false,
    })
    @IsOptional()
    @MinLength(6, { message: 'O CRM deve conter 6 números' })
    crm?: string;
}
