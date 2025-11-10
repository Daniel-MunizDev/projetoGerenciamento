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
exports.FuncionariosController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const createFuncionario_dto_1 = require("./dto/createFuncionario.dto");
const updatefuncionario_dto_1 = require("./dto/updatefuncionario.dto");
const funcionarios_service_1 = require("./funcionarios.service");
let FuncionariosController = class FuncionariosController {
    funcionariosService;
    constructor(funcionariosService) {
        this.funcionariosService = funcionariosService;
    }
    createFuncionario(data) {
        return this.funcionariosService.createFuncionarios(data);
    }
    updateFunc(id, data) {
        return this.funcionariosService.updateFunc(id, data);
    }
    findFuncionarios(id) {
        return this.funcionariosService.findFuncionarios(id);
    }
    getAll() {
        return this.funcionariosService.getAll();
    }
    delFunc(id) {
        return this.funcionariosService.delFuncionario(id);
    }
};
exports.FuncionariosController = FuncionariosController;
__decorate([
    (0, common_1.Post)(),
    (0, common_1.UsePipes)(new common_1.ValidationPipe()),
    (0, swagger_1.ApiOperation)({ summary: 'Cadastrar novo funcionário' }),
    (0, swagger_1.ApiResponse)({ status: 201, description: 'Funcionário criado com sucesso' }),
    (0, swagger_1.ApiResponse)({ status: 400, description: 'Erro ao cadastrar funcionário' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [createFuncionario_dto_1.CreateFuncionarioDTO]),
    __metadata("design:returntype", void 0)
], FuncionariosController.prototype, "createFuncionario", null);
__decorate([
    (0, common_1.Put)(':id_funcionario'),
    (0, swagger_1.ApiOperation)({ summary: 'Atualizar dados do funcionário' }),
    (0, swagger_1.ApiParam)({ name: 'id_funcionario', description: 'ID do funcionário a ser atualizado' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Funcionário atualizado com sucesso' }),
    (0, swagger_1.ApiResponse)({ status: 400, description: 'Erro ao atualizar funcionário' }),
    __param(0, (0, common_1.Param)('id_funcionario')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, updatefuncionario_dto_1.UpdateFuncionariosDto]),
    __metadata("design:returntype", void 0)
], FuncionariosController.prototype, "updateFunc", null);
__decorate([
    (0, common_1.Get)(':id_funcionario'),
    (0, swagger_1.ApiOperation)({ summary: 'Buscar funcionário pelo ID' }),
    (0, swagger_1.ApiParam)({ name: 'id_funcionario', description: 'ID do funcionário a ser buscado' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Funcionário encontrado com sucesso' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Funcionário não encontrado' }),
    __param(0, (0, common_1.Param)('id_funcionario')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], FuncionariosController.prototype, "findFuncionarios", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'Listar todos os funcionários cadastrados' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Lista de funcionários retornada com sucesso' }),
    (0, swagger_1.ApiResponse)({ status: 204, description: 'Nenhum funcionário encontrado' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], FuncionariosController.prototype, "getAll", null);
__decorate([
    (0, common_1.Delete)(':id_funcionario'),
    (0, swagger_1.ApiOperation)({ summary: 'Deletar funcionário pelo ID' }),
    (0, swagger_1.ApiParam)({ name: 'id_funcionario', description: 'ID do funcionário a ser deletado' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Funcionário deletado com sucesso' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Funcionário não encontrado' }),
    __param(0, (0, common_1.Param)('id_funcionario')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], FuncionariosController.prototype, "delFunc", null);
exports.FuncionariosController = FuncionariosController = __decorate([
    (0, swagger_1.ApiTags)('Funcionários'),
    (0, common_1.Controller)('funcionarios'),
    __metadata("design:paramtypes", [funcionarios_service_1.FuncionariosService])
], FuncionariosController);
//# sourceMappingURL=funcionarios.controller.js.map