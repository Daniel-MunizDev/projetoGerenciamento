import { ApiProperty } from "@nestjs/swagger";
import { IsOptional, MinLength } from "class-validator";

export class UpdateUserDto {
    @ApiProperty({
        description: 'Nome completo do paciente',
        minLength: 5,
        required: false,
    })
    @IsOptional()
    @MinLength(5, { message: 'O nome deve ter no mínimo 5 caracteres' })
    nome_paciente?: string;

    @ApiProperty({
        description: 'Telefone do paciente (com DDD)',
        minLength: 11,
        required: false,
    })
    @IsOptional()
    @MinLength(11, { message: 'O telefone deve conter no mínimo 11 caracteres' })
    telefone?: string;

    @ApiProperty({
        description: 'Cidade onde o paciente reside',
        required: false,
    })
    @IsOptional()
    cidade?: string;

    @ApiProperty({
        description: 'Sexo do paciente',
        required: false,
    })
    @IsOptional()
    sexo?: string;

    @ApiProperty({
        description: 'Data de nascimento do paciente',
        required: false,
    })
    @IsOptional()
    data_nascimento?: string;

    @ApiProperty({
        description: 'Data de cadastro do paciente',
        required: false,
    })
    @IsOptional()
    data_cadastro?: string;
}
