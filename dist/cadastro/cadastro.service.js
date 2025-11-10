"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CadastroService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let CadastroService = class CadastroService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async createUser(data) {
        try {
            console.log(data);
            const user = await this.prisma.user.create({ data });
            return user;
        }
        catch (error) {
            console.log("Erro ao criar usuário:", error);
            return { error: "Erro ao criar usuário", STATUS_CODES: "400" };
        }
    }
    async updateUser(id, data) {
        try {
            const userId = parseInt(id, 10);
            if (isNaN(userId)) {
                const message = `ID inválido: ${userId}`;
                console.log(message);
                return { error: message };
            }
            console.log("Requisição para editar o ID:", id.toString());
            console.log("Dados recebidos para edição:", data);
            const existingUser = await this.prisma.user.findUnique({
                where: { id: userId },
            });
            if (!existingUser) {
                const message = `ID não localizado: ${userId}`;
                console.log(message);
                return { error: message };
            }
            const updateUser = await this.prisma.user.update({
                where: { id: userId },
                data,
            });
            console.log("Usuário atualizado com sucesso:", updateUser);
            return updateUser;
        }
        catch (error) {
            console.error("Erro ao atualizar usuário:", error);
            return { error: "Erro interno ao atualizar usuário", STATUS_CODES: "400" };
        }
    }
    async findUser(id) {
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
        }
        catch (error) {
            console.error("Erro ao buscar usuário:", error);
            return { error: "Erro ao buscar usuário", STATUS_CODES: "400" };
        }
    }
    async getAll() {
        try {
            return this.prisma.user.findMany();
        }
        catch (error) {
            console.error("Erro ao listar usuários:", error);
            return { error: "Erro ao listar usuários", STATUS_CODES: "400" };
        }
    }
    async delUser(id) {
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
        }
        catch (error) {
            console.error("Erro ao deletar usuário:", error);
            return { error: "Erro ao deletar usuário", STATUS_CODES: "400" };
        }
    }
};
exports.CadastroService = CadastroService;
exports.CadastroService = CadastroService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], CadastroService);
//# sourceMappingURL=cadastro.service.js.map