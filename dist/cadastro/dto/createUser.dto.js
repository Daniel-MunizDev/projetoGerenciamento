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
exports.CreateUserDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
class CreateUserDto {
    nome_paciente;
    telefone;
    cidade;
    sexo;
    id_exame;
    data_nascimento;
    data_cadastro;
    protocolo_id;
    cartao_sus;
}
exports.CreateUserDto = CreateUserDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Nome completo do paciente', minLength: 5 }),
    (0, class_validator_1.IsNotEmpty)({ message: 'O nome é obrigatório' }),
    (0, class_validator_1.MinLength)(5, { message: 'O nome deve ter no mínimo 5 caracteres' }),
    __metadata("design:type", String)
], CreateUserDto.prototype, "nome_paciente", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Telefone do paciente (com DDD)', minLength: 11 }),
    (0, class_validator_1.IsNotEmpty)({ message: 'O telefone é obrigatório' }),
    (0, class_validator_1.MinLength)(11, { message: 'O telefone deve conter no mínimo 11 caracteres' }),
    __metadata("design:type", String)
], CreateUserDto.prototype, "telefone", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Cidade onde o paciente reside' }),
    (0, class_validator_1.IsNotEmpty)({ message: 'O nome da cidade é obrigatório' }),
    __metadata("design:type", String)
], CreateUserDto.prototype, "cidade", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Sexo do paciente' }),
    (0, class_validator_1.IsNotEmpty)({ message: 'Sexo obrigatório' }),
    __metadata("design:type", String)
], CreateUserDto.prototype, "sexo", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'ID do exame associado ao paciente' }),
    (0, class_validator_1.IsNotEmpty)({ message: 'Id_exame obrigatório' }),
    __metadata("design:type", String)
], CreateUserDto.prototype, "id_exame", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Data de nascimento do paciente' }),
    (0, class_validator_1.IsNotEmpty)({ message: 'Data de nascimento obrigatória' }),
    __metadata("design:type", String)
], CreateUserDto.prototype, "data_nascimento", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Data de cadastro do paciente' }),
    (0, class_validator_1.IsNotEmpty)({ message: 'Data de cadastro obrigatória' }),
    __metadata("design:type", String)
], CreateUserDto.prototype, "data_cadastro", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Protocolo de atendimento' }),
    (0, class_validator_1.IsNotEmpty)({ message: 'Protocolo_id obrigatório' }),
    __metadata("design:type", String)
], CreateUserDto.prototype, "protocolo_id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Número do Cartão Nacional do SUS' }),
    (0, class_validator_1.IsNotEmpty)({ message: 'Cartão do SUS obrigatório' }),
    __metadata("design:type", String)
], CreateUserDto.prototype, "cartao_sus", void 0);
//# sourceMappingURL=createUser.dto.js.map