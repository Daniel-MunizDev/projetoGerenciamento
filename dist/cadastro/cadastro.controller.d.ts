import { CadastroService } from './cadastro.service';
import { CreateUserDto } from './dto/createUser.dto';
import { UpdateUserDto } from './dto/updateUser.dto';
export declare class CadastroController {
    private readonly cadastroService;
    constructor(cadastroService: CadastroService);
    createUser(data: CreateUserDto): Promise<{
        nome_paciente: string;
        telefone: string;
        cidade: string;
        sexo: string;
        id_exame: string;
        data_nascimento: string;
        data_cadastro: string;
        protocolo_id: string;
        cartao_sus: string;
        tipo: number;
        id: number;
    } | {
        error: string;
        STATUS_CODES: string;
    }>;
    updateUser(id: string, data: UpdateUserDto): Promise<{
        nome_paciente: string;
        telefone: string;
        cidade: string;
        sexo: string;
        id_exame: string;
        data_nascimento: string;
        data_cadastro: string;
        protocolo_id: string;
        cartao_sus: string;
        tipo: number;
        id: number;
    } | {
        error: string;
        STATUS_CODES?: undefined;
    } | {
        error: string;
        STATUS_CODES: string;
    }>;
    findUser(id: string): Promise<{
        nome_paciente: string;
        telefone: string;
        cidade: string;
        sexo: string;
        id_exame: string;
        data_nascimento: string;
        data_cadastro: string;
        protocolo_id: string;
        cartao_sus: string;
        tipo: number;
        id: number;
    } | {
        error: string;
        STATUS_CODES?: undefined;
    } | {
        error: string;
        STATUS_CODES: string;
    }>;
    getAll(): Promise<{
        nome_paciente: string;
        telefone: string;
        cidade: string;
        sexo: string;
        id_exame: string;
        data_nascimento: string;
        data_cadastro: string;
        protocolo_id: string;
        cartao_sus: string;
        tipo: number;
        id: number;
    }[] | {
        error: string;
        STATUS_CODES: string;
    }>;
    delUser(id: string): Promise<{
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
