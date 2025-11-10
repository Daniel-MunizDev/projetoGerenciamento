"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CadastroModule = void 0;
const common_1 = require("@nestjs/common");
const cadastro_controller_1 = require("./cadastro.controller");
const cadastro_service_1 = require("./cadastro.service");
const prisma_module_1 = require("../prisma/prisma.module");
let CadastroModule = class CadastroModule {
};
exports.CadastroModule = CadastroModule;
exports.CadastroModule = CadastroModule = __decorate([
    (0, common_1.Module)({
        imports: [prisma_module_1.PrismaModule],
        controllers: [cadastro_controller_1.CadastroController],
        providers: [cadastro_service_1.CadastroService]
    })
], CadastroModule);
//# sourceMappingURL=cadastro.module.js.map