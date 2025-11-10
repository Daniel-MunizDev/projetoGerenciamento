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
exports.UpdateUserDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
class UpdateUserDto {
    nome_paciente;
    telefone;
    cidade;
    sexo;
    data_nascimento;
    data_cadastro;
}
exports.UpdateUserDto = UpdateUserDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Nome completo do paciente',
        minLength: 5,
        required: false,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MinLength)(5, { message: 'O nome deve ter no mínimo 5 caracteres' }),
    __metadata("design:type", String)
], UpdateUserDto.prototype, "nome_paciente", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Telefone do paciente (com DDD)',
        minLength: 11,
        required: false,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MinLength)(11, { message: 'O telefone deve conter no mínimo 11 caracteres' }),
    __metadata("design:type", String)
], UpdateUserDto.prototype, "telefone", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Cidade onde o paciente reside',
        required: false,
    }),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpdateUserDto.prototype, "cidade", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Sexo do paciente',
        required: false,
    }),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpdateUserDto.prototype, "sexo", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Data de nascimento do paciente',
        required: false,
    }),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpdateUserDto.prototype, "data_nascimento", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Data de cadastro do paciente',
        required: false,
    }),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpdateUserDto.prototype, "data_cadastro", void 0);
//# sourceMappingURL=updateUser.dto.js.map