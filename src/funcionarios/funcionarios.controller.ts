//import todos métodos verbos post, delete e put
import { Body, Controller, Delete, Get, Param, Post, Put, UsePipes, ValidationPipe } from '@nestjs/common';
import { ApiOperation, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';
import { CreateFuncionarioDTO } from './dto/createFuncionario.dto';
import { UpdateFuncionariosDto } from './dto/updatefuncionario.dto';
import { FuncionariosService } from './funcionarios.service';

@ApiTags('Funcionários') // cria uma seção separada no Swagger
@Controller('funcionarios')
export class FuncionariosController {
    constructor(private readonly funcionariosService: FuncionariosService) { }

    //  Criar novo funcionário
    @Post()
    @UsePipes(new ValidationPipe())
    @ApiOperation({ summary: 'Cadastrar novo funcionário' })
    @ApiResponse({ status: 201, description: 'Funcionário criado com sucesso' })
    @ApiResponse({ status: 400, description: 'Erro ao cadastrar funcionário' })
    createFuncionario(@Body() data: CreateFuncionarioDTO) {
        return this.funcionariosService.createFuncionarios(data);
    }

    //  Atualizar funcionário existente
    @Put(':id_funcionario')
    @ApiOperation({ summary: 'Atualizar dados do funcionário' })
    @ApiParam({ name: 'id_funcionario', description: 'ID do funcionário a ser atualizado' })
    @ApiResponse({ status: 200, description: 'Funcionário atualizado com sucesso' })
    @ApiResponse({ status: 400, description: 'Erro ao atualizar funcionário' })
    updateFunc(@Param('id_funcionario') id: string, @Body() data: UpdateFuncionariosDto) {
        return this.funcionariosService.updateFunc(id, data);
    }

    //  Buscar um único funcionário pelo ID
    @Get(':id_funcionario')
    @ApiOperation({ summary: 'Buscar funcionário pelo ID' })
    @ApiParam({ name: 'id_funcionario', description: 'ID do funcionário a ser buscado' })
    @ApiResponse({ status: 200, description: 'Funcionário encontrado com sucesso' })
    @ApiResponse({ status: 404, description: 'Funcionário não encontrado' })
    findFuncionarios(@Param('id_funcionario') id: string) {
        return this.funcionariosService.findFuncionarios(id);
    }

    //  Listar todos os funcionários
    @Get()
    @ApiOperation({ summary: 'Listar todos os funcionários cadastrados' })
    @ApiResponse({ status: 200, description: 'Lista de funcionários retornada com sucesso' })
    @ApiResponse({ status: 204, description: 'Nenhum funcionário encontrado' })
    getAll() {
        return this.funcionariosService.getAll();
    }

    //  Deletar funcionário pelo ID
    @Delete(':id_funcionario')
    @ApiOperation({ summary: 'Deletar funcionário pelo ID' })
    @ApiParam({ name: 'id_funcionario', description: 'ID do funcionário a ser deletado' })
    @ApiResponse({ status: 200, description: 'Funcionário deletado com sucesso' })
    @ApiResponse({ status: 404, description: 'Funcionário não encontrado' })
    delFunc(@Param('id_funcionario') id: string) {
        return this.funcionariosService.delFuncionario(id);
    }
}
