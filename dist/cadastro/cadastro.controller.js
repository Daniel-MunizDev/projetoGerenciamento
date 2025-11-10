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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CadastroController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const cadastro_service_1 = require("./cadastro.service");
const createUser_dto_1 = require("./dto/createUser.dto");
const updateUser_dto_1 = require("./dto/updateUser.dto");
let CadastroController = class CadastroController {
    cadastroService;
    constructor(cadastroService) {
        this.cadastroService = cadastroService;
    }
    createUser(data) {
        return this.cadastroService.createUser(data);
    }
    updateUser(id, data) {
        return this.cadastroService.updateUser(id, data);
    }
    findUser(id) {
        return this.cadastroService.findUser(id);
    }
    getAll() {
        return this.cadastroService.getAll();
    }
    async delUser(id) {
        const message = await this.cadastroService.delUser(id);
        console.log(message);
        return message;
    }
};
exports.CadastroController = CadastroController;
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({ summary: 'Cadastrar novo paciente' }),
    (0, swagger_1.ApiResponse)({ status: 201, description: 'Paciente criado com sucesso' }),
    (0, swagger_1.ApiResponse)({ status: 400, description: 'Erro ao cadastrar paciente' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [createUser_dto_1.CreateUserDto]),
    __metadata("design:returntype", void 0)
], CadastroController.prototype, "createUser", null);
__decorate([
    (0, common_1.Put)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Atualizar dados do paciente' }),
    (0, swagger_1.ApiParam)({ name: 'id', description: 'ID do paciente a ser atualizado' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Paciente atualizado com sucesso' }),
    (0, swagger_1.ApiResponse)({ status: 400, description: 'Erro ao atualizar paciente' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, updateUser_dto_1.UpdateUserDto]),
    __metadata("design:returntype", void 0)
], CadastroController.prototype, "updateUser", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Buscar paciente pelo ID' }),
    (0, swagger_1.ApiParam)({ name: 'id', description: 'ID do paciente a ser buscado' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Paciente encontrado com sucesso' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Paciente não encontrado' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], CadastroController.prototype, "findUser", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'Listar todos os pacientes cadastrados' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Lista de pacientes retornada com sucesso' }),
    (0, swagger_1.ApiResponse)({ status: 204, description: 'Nenhum paciente encontrado' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], CadastroController.prototype, "getAll", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Deletar paciente pelo ID' }),
    (0, swagger_1.ApiParam)({ name: 'id', description: 'ID do paciente a ser deletado' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Paciente deletado com sucesso' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Paciente não encontrado' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], CadastroController.prototype, "delUser", null);
exports.CadastroController = CadastroController = __decorate([
    (0, swagger_1.ApiTags)('Usuários'),
    (0, common_1.Controller)('cadastro'),
    __metadata("design:paramtypes", [cadastro_service_1.CadastroService])
], CadastroController);
//# sourceMappingURL=cadastro.controller.js.map