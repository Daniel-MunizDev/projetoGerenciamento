import { PrismaService } from 'src/prisma/prisma.service';
import { CreateFuncionarioDTO } from './dto/createFuncionario.dto';
import { UpdateFuncionariosDto } from './dto/updatefuncionario.dto';
export declare class FuncionariosService {
    private prisma;
    constructor(prisma: PrismaService);
    createFuncionarios(data: CreateFuncionarioDTO): Promise<{
        tipo: number;
        nome_funcionario: string | null;
        especialidade_medica: string;
        medico_responsavel: string;
        crm: string | null;
        id_funcionario: number;
    } | {
        data: string;
        STATUS_CODES: string;
    }>;
    updateFunc(id: string, data: UpdateFuncionariosDto): Promise<{
        tipo: number;
        nome_funcionario: string | null;
        especialidade_medica: string;
        medico_responsavel: string;
        crm: string | null;
        id_funcionario: number;
    } | {
        error: string;
        STATUS_CODES?: undefined;
    } | {
        error: string;
        STATUS_CODES: string;
    }>;
    findFuncionarios(id: string): Promise<{
        tipo: number;
        nome_funcionario: string | null;
        especialidade_medica: string;
        medico_responsavel: string;
        crm: string | null;
        id_funcionario: number;
    } | {
        error: string;
        STATUS_CODES?: undefined;
    } | {
        error: string;
        STATUS_CODES: string;
    }>;
    getAll(): Promise<{
        tipo: number;
        nome_funcionario: string | null;
        especialidade_medica: string;
        medico_responsavel: string;
        crm: string | null;
        id_funcionario: number;
    }[] | {
        error: string;
        STATUS_CODES: string;
    }>;
    delFuncionario(id: string): Promise<{
        error: string;
        message?: undefined;
        STATUS_CODES?: undefined;
    } | {
        message: string;
        error?: undefined;
        STATUS_CODES?: undefined;
    } | {
        error: string;
        STATUS_CODES: string;
        message?: undefined;
    }>;
}
