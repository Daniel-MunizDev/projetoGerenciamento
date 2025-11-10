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
exports.UpdateFuncionariosDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
class UpdateFuncionariosDto {
    nome_funcionario;
    medico_responsavel;
    especialidade_medica;
    crm;
}
exports.UpdateFuncionariosDto = UpdateFuncionariosDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Nome completo do funcionário',
        minLength: 4,
    }),
    (0, class_validator_1.IsNotEmpty)({ message: 'O nome não pode ser vazio' }),
    (0, class_validator_1.MinLength)(4, { message: 'O nome deve ter no mínimo 4 caracteres' }),
    __metadata("design:type", String)
], UpdateFuncionariosDto.prototype, "nome_funcionario", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Nome completo do médico responsável',
        minLength: 4,
    }),
    (0, class_validator_1.IsNotEmpty)({ message: 'O nome do médico responsável é obrigatório' }),
    (0, class_validator_1.MinLength)(4, { message: 'O nome deve ter no mínimo 4 caracteres' }),
    __metadata("design:type", String)
], UpdateFuncionariosDto.prototype, "medico_responsavel", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Especialidade médica do responsável',
        minLength: 5,
    }),
    (0, class_validator_1.IsNotEmpty)({ message: 'Informe a especialidade do médico responsável' }),
    (0, class_validator_1.MinLength)(5, { message: 'Deve conter ao menos 5 caracteres' }),
    __metadata("design:type", String)
], UpdateFuncionariosDto.prototype, "especialidade_medica", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'CRM do médico (campo opcional)',
        minLength: 6,
        required: false,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MinLength)(6, { message: 'O CRM deve conter 6 números' }),
    __metadata("design:type", String)
], UpdateFuncionariosDto.prototype, "crm", void 0);
//# sourceMappingURL=updatefuncionario.dto.js.map