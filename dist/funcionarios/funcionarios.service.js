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
exports.FuncionariosService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let FuncionariosService = class FuncionariosService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async createFuncionarios(data) {
        console.log("Dados recebidos para inclusão");
        console.log(data);
        try {
            const funcionarios = await this.prisma.funcionarios.create({
                data,
            });
            console.log("Usuário criado com sucesso:", funcionarios);
            return funcionarios;
        }
        catch (error) {
            console.log("Erro ao criar usuário:", error);
            return { data: "Erro ao criar usuário", STATUS_CODES: "400" };
        }
    }
    async updateFunc(id, data) {
        try {
            const IdFuncionario = parseInt(id, 10);
            if (isNaN(IdFuncionario)) {
                const message = `${id} - ID inválido`;
                console.log(message);
                return { error: message };
            }
            console.log("Requisição para editar o ID:", id.toString());
            console.log("Dados recebidos para edição:");
            console.log(data);
            const existingFuncionario = await this.prisma.funcionarios.findUnique({
                where: { id_funcionario: IdFuncionario },
            });
            if (!existingFuncionario) {
                const message = `${IdFuncionario} não localizado no Banco de Dados`;
                console.log(message);
                return { error: message };
            }
            const updateFuncionario = await this.prisma.funcionarios.update({
                where: { id_funcionario: IdFuncionario },
                data,
            });
            console.log("Funcionário atualizado com sucesso!");
            return updateFuncionario;
        }
        catch (error) {
            console.error("Erro ao atualizar funcionário:", error);
            return { error: "Erro interno ao atualizar funcionário", STATUS_CODES: "400" };
        }
    }
    async findFuncionarios(id) {
        try {
            const IdFuncionario = parseInt(id, 10);
            if (isNaN(IdFuncionario)) {
                const message = `${id} - ID inválido`;
                console.log(message);
                return { error: message };
            }
            console.log(IdFuncionario);
            const existingFuncionario = await this.prisma.funcionarios.findUnique({
                where: { id_funcionario: IdFuncionario },
            });
            if (!existingFuncionario) {
                const message = `Funcionário ${IdFuncionario} não encontrado`;
                console.log(message);
                return { error: message };
            }
            console.log("Funcionário encontrado");
            return existingFuncionario;
        }
        catch (error) {
            console.log("Erro ao buscar funcionário:", error);
            return { error: "Erro ao buscar funcionário", STATUS_CODES: "400" };
        }
    }
    async getAll() {
        try {
            return this.prisma.funcionarios.findMany();
        }
        catch (error) {
            console.log("Erro ao listar funcionários:", error);
            return { error: "Erro interno ao listar todos", STATUS_CODES: "400" };
        }
    }
    async delFuncionario(id) {
        try {
            const funcionarioId = parseInt(id, 10);
            if (isNaN(funcionarioId)) {
                const message = `${id} - ID inválido`;
                console.log(message);
                return { error: message };
            }
            console.log(funcionarioId);
            const existingFuncionario = await this.prisma.funcionarios.findUnique({
                where: { id_funcionario: funcionarioId },
            });
            console.log(funcionarioId);
            if (!existingFuncionario) {
                const message = `Funcionário ${funcionarioId} não encontrado`;
                console.log(message);
                return { error: message };
            }
            await this.prisma.funcionarios.delete({
                where: { id_funcionario: funcionarioId },
            });
            console.log("Funcionário deletado com sucesso!");
            return { message: `Funcionário ${funcionarioId} deletado com sucesso.` };
        }
        catch (error) {
            console.log("Erro ao deletar funcionário:", error);
            return { error: "Erro ao deletar funcionário", STATUS_CODES: "400" };
        }
    }
};
exports.FuncionariosService = FuncionariosService;
exports.FuncionariosService = FuncionariosService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], FuncionariosService);
//# sourceMappingURL=funcionarios.service.js.map