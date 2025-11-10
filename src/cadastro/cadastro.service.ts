import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateUserDto } from './dto/createUser.dto';
import { UpdateUserDto } from './dto/updateUser.dto';

@Injectable()
export class CadastroService {
    // Adiciona o Prisma para interagir com o Banco de Dados
    constructor(private prisma: PrismaService) { }

    /*
    VERBO = POST (service) 
    Método para criar um novo usuário 
    Recebe dados já validados pelo CreateUserDto no controller
    Aqui não é feita validação, apenas inserção no banco
    OBS: se o DTO não tiver todos os campos corretos, gera erro
    */
    async createUser(data: CreateUserDto) {
        try {
            console.log(data);
            const user = await this.prisma.user.create({ data });
            return user;
        } catch (error) {
            console.log("Erro ao criar usuário:", error);
            return { error: "Erro ao criar usuário", STATUS_CODES: "400" };
        }
    }

    /*
    VERBO = PUT (service)
    Uso de PARAM, que é adicionado no final da URI
    Exemplo: http://localhost:3030/cadastro/id 
    Boa prática em requisições de edição: verificar antes se existe o registro
    */
    async updateUser(id: string, data: UpdateUserDto) {
        try {
            const userId = parseInt(id, 10);
            // Verifica se o ID é válido 
            if (isNaN(userId)) {
                const message = `ID inválido: ${userId}`;
                console.log(message);
                return { error: message };
            }

            console.log("Requisição para editar o ID:", id.toString());
            console.log("Dados recebidos para edição:", data);

            // Verifica se o registro existe
            const existingUser = await this.prisma.user.findUnique({
                where: { id: userId },
            });
            if (!existingUser) {
                const message = `ID não localizado: ${userId}`;
                console.log(message);
                return { error: message };
            }

            // Atualiza o registro
            const updateUser = await this.prisma.user.update({
                where: { id: userId },
                data,
            });

            /* Exemplo de uso dos campos vindos do banco:
            const nome_paciente = updateUser.nome_paciente;
            const cidade = updateUser.cidade;
            const telefone = updateUser.telefone;
            const message = `O usuário ${nome_paciente}, com o telefone ${telefone}, da cidade ${cidade}, foi atualizado.`;
            return message;
            */
            console.log("Usuário atualizado com sucesso:", updateUser);
            return updateUser;
        } catch (error) {
            console.error("Erro ao atualizar usuário:", error);
            return { error: "Erro interno ao atualizar usuário", STATUS_CODES: "400" };
        }
    }

    /* 
    Método -> FindUser 
    Busca um registro na tabela pelo ID (param string)
    Exemplo de URI: http://localhost:3000/cadastro/id
    */
    async findUser(id: string) {
        try {
            const userId = parseInt(id, 10);
            if (isNaN(userId)) {
                const message = `ID inválido: ${userId}`;
                console.log(message);
                return { error: message };
            }

            console.log("Mostrando na tela o ID buscado:", userId);

            const existingUser = await this.prisma.user.findFirst({
                where: { id: userId },
            });

            if (!existingUser) {
                const message = `Usuário com ID ${userId} não encontrado...`;
                console.log(message);
                return { error: message };
            }

            console.log("Usuário localizado:", existingUser);
            return existingUser;
        } catch (error) {
            console.error("Erro ao buscar usuário:", error);
            return { error: "Erro ao buscar usuário", STATUS_CODES: "400" };
        }
    }

    // Método GET -> Listar todos os usuários
    async getAll() {
        try {
            return this.prisma.user.findMany();
        } catch (error) {
            console.error("Erro ao listar usuários:", error);
            return { error: "Erro ao listar usuários", STATUS_CODES: "400" };
        }
    }

    // Método DELETE -> Deletar registro
    async delUser(id: string) {
        try {
            const userId = parseInt(id, 10);
            if (isNaN(userId)) {
                const message = `ID inválido: ${userId}`;
                console.log(message);
                return { error: message };
            }
            console.log("Requisição para deletar o ID:", id.toString());

            const existingUser = await this.prisma.user.findUnique({
                where: { id: userId },
            });

            if (!existingUser) {
                const message = "Registro não localizado no banco de dados.";
                console.log(message);
                return { error: message };
            }

            await this.prisma.user.delete({
                where: { id: userId },
            });

            const message = `${existingUser.nome_paciente} foi deletado com sucesso.`;
            console.log(message);
            return { message };
        } catch (error) {
            console.error("Erro ao deletar usuário:", error);
            return { error: "Erro ao deletar usuário", STATUS_CODES: "400" };
        }
    }
}

