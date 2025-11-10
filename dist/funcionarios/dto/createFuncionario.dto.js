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
exports.CreateFuncionarioDTO = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
class CreateFuncionarioDTO {
    nome_funcionario;
    especialidade_medica;
    medico_responsavel;
    crm;
}
exports.CreateFuncionarioDTO = CreateFuncionarioDTO;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Nome completo do funcionário (opcional)',
        minLength: 5,
        required: false,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MinLength)(5, { message: 'O nome deve ter no mínimo 5 caracteres' }),
    __metadata("design:type", String)
], CreateFuncionarioDTO.prototype, "nome_funcionario", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Especialidade médica do funcionário',
        minLength: 3,
    }),
    (0, class_validator_1.IsNotEmpty)({ message: 'Especialidade médica obrigatória' }),
    (0, class_validator_1.MinLength)(3, { message: 'Favor colocar sua especialidade médica' }),
    __metadata("design:type", String)
], CreateFuncionarioDTO.prototype, "especialidade_medica", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Nome completo do médico responsável',
        minLength: 8,
    }),
    (0, class_validator_1.IsNotEmpty)({ message: 'Nome do médico responsável obrigatório' }),
    (0, class_validator_1.MinLength)(8, { message: 'Informe nome e sobrenome do médico responsável' }),
    __metadata("design:type", String)
], CreateFuncionarioDTO.prototype, "medico_responsavel", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Número do CRM do médico',
        minLength: 6,
    }),
    (0, class_validator_1.IsNotEmpty)({ message: 'CRM obrigatório' }),
    (0, class_validator_1.MinLength)(6, { message: 'Digite os 6 dígitos do CRM' }),
    __metadata("design:type", String)
], CreateFuncionarioDTO.prototype, "crm", void 0);
//# sourceMappingURL=createFuncionario.dto.js.map