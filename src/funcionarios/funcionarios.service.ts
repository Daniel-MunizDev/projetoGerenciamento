import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateFuncionarioDTO } from './dto/createFuncionario.dto';
import { UpdateFuncionariosDto } from './dto/updatefuncionario.dto';

@Injectable()
export class FuncionariosService {
    // Adiciona o Prisma para interagir com o Banco de Dados 
    constructor(private prisma: PrismaService) { }

    // Onde fica a regra de negócio: os MÉTODOS 

    /* Método = POST -> Criar novo usuário
       Dados chegam pela variável data do controller
       URI -> http://localhost:3000/funcionarios/

       Método do service para criar um novo usuário
       Recebe dados já validados pelo CreateFuncionarioDTO no controller
       Aqui não é feita validação, apenas inserção no banco */
    async createFuncionarios(data: CreateFuncionarioDTO) {
        console.log("Dados recebidos para inclusão");
        console.log(data);
        try {
            const funcionarios = await this.prisma.funcionarios.create({
                data,
            });
            console.log("Usuário criado com sucesso:", funcionarios);
            return funcionarios; // Retorna o usuário criado em JSON
        } catch (error) {
            console.log("Erro ao criar usuário:", error);
            return { data: "Erro ao criar usuário", STATUS_CODES: "400" };
        }
    }

    /* VERBO = PUT
       Uso de PARAM, que é adicionar o número no final da URI 
       URI -> http://localhost:3000/funcionarios/ID
       Boa prática em requisições de edição:
       verificar antes se existe o registro na tabela */
    async updateFunc(id: string, data: UpdateFuncionariosDto) {
        try {
            // Convertendo o valor para número inteiro
            const IdFuncionario = parseInt(id, 10);

            // Verifica se o id é um número válido
            if (isNaN(IdFuncionario)) {
                const message = `${id} - ID inválido`;
                console.log(message);
                return { error: message }; // Retorna em JSON se erro 
            }

            console.log("Requisição para editar o ID:", id.toString());
            console.log("Dados recebidos para edição:");
            console.log(data);

            // Verifica se o registro existe
            const existingFuncionario = await this.prisma.funcionarios.findUnique({
                where: { id_funcionario: IdFuncionario },
            });

            if (!existingFuncionario) {
                const message = `${IdFuncionario} não localizado no Banco de Dados`;
                console.log(message);
                return { error: message };
            }

            // Atualiza o registro
            const updateFuncionario = await this.prisma.funcionarios.update({
                where: { id_funcionario: IdFuncionario },
                data,
            });

            console.log("Funcionário atualizado com sucesso!");
            return updateFuncionario; // Retorna o registro atualizado em JSON

        } catch (error) {
            // Captura qualquer erro inesperado
            // Exemplos: banco fora do ar, erro no Prisma, bug inesperado no código
            console.error("Erro ao atualizar funcionário:", error);
            return { error: "Erro interno ao atualizar funcionário", STATUS_CODES: "400" };
        }
    }

    /* Método = GET 
       Buscar 1 funcionário 
       Uso de PARAM, que é adicionar o número no final da URI 
       URI -> http://localhost:3000/funcionarios/id
       Busca o registro na tabela */
    async findFuncionarios(id: string) {
        try {
            const IdFuncionario = parseInt(id, 10);

            // Validação do id inválido com if usando (isNaN) 
            // Gera um NaN (não é número) se o usuário enviar uma letra
            if (isNaN(IdFuncionario)) {
                const message = `${id} - ID inválido`;
                console.log(message);
                return { error: message }; // Retorno padronizado JSON
            }

            console.log(IdFuncionario);

            // Consulta usando o Prisma
            // Localizando o funcionário pelo ID 
            const existingFuncionario = await this.prisma.funcionarios.findUnique({
                where: { id_funcionario: IdFuncionario },
            });

            // Caso não exista
            if (!existingFuncionario) {
                const message = `Funcionário ${IdFuncionario} não encontrado`;
                console.log(message);
                return { error: message }; // Retorno para API erro
            }

            // Funcionário encontrado com sucesso
            console.log("Funcionário encontrado");
            return existingFuncionario;

        } catch (error) {
            // Captura qualquer erro inesperado
            // Exemplos: banco fora do ar, erro no Prisma, bug inesperado no código
            console.log("Erro ao buscar funcionário:", error);
            return { error: "Erro ao buscar funcionário", STATUS_CODES: "400" }; // Retorno para API
        }
    }

    // Método getAll -> Listar toda a lista 
    async getAll() {
        try {
            // Retorna todos os registros da tabela
            return this.prisma.funcionarios.findMany();
        } catch (error) {
            console.log("Erro ao listar funcionários:", error);
            return { error: "Erro interno ao listar todos", STATUS_CODES: "400" };
        }
    }

    // Método DELETE -> Deletar usuário pelo id 
    async delFuncionario(id: string) {
        try {
            // parseInt("15", 10) -> 15 -> decimal normal. Pode assumir outro, como 16 = hexadecimal
            const funcionarioId = parseInt(id, 10); // Converte id para número base decimal (números normais)

            if (isNaN(funcionarioId)) {
                const message = `${id} - ID inválido`;
                console.log(message);
                return { error: message }; // Retorna padronizado em JSON
            }

            console.log(funcionarioId);

            // Consultando usando o Prisma
            // Localizando o funcionário pelo id
            const existingFuncionario = await this.prisma.funcionarios.findUnique({
                where: { id_funcionario: funcionarioId },
            });

            console.log(funcionarioId);

            // Caso não exista retorna uma mensagem 
            if (!existingFuncionario) {
                const message = `Funcionário ${funcionarioId} não encontrado`;
                console.log(message);
                return { error: message }; // Retorna para API erro
            }

            await this.prisma.funcionarios.delete({
                where: { id_funcionario: funcionarioId },
            });

            console.log("Funcionário deletado com sucesso!");
            return { message: `Funcionário ${funcionarioId} deletado com sucesso.` };

        } catch (error) {
            // Captura qualquer erro inesperado 
            // Ex: banco fora do ar, erro no Prisma, bug inesperado no código
            console.log("Erro ao deletar funcionário:", error);
            return { error: "Erro ao deletar funcionário", STATUS_CODES: "400" };
        }
    }
}
