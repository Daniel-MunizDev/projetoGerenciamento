//import todos métodos verbos post, delete e put
import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { ApiOperation, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';
import { CadastroService } from './cadastro.service';
import { CreateUserDto } from './dto/createUser.dto';
import { UpdateUserDto } from './dto/updateUser.dto';

@ApiTags('Usuários') // nome do grupo no Swagger
@Controller('cadastro')
export class CadastroController {
    constructor(private readonly cadastroService: CadastroService) { }

    //  Criar novo usuário
    @Post()
    @ApiOperation({ summary: 'Cadastrar novo paciente' })
    @ApiResponse({ status: 201, description: 'Paciente criado com sucesso' })
    @ApiResponse({ status: 400, description: 'Erro ao cadastrar paciente' })
    createUser(@Body() data: CreateUserDto) {
        return this.cadastroService.createUser(data);
    }

    //  Atualizar usuário existente
    @Put(':id')
    @ApiOperation({ summary: 'Atualizar dados do paciente' })
    @ApiParam({ name: 'id', description: 'ID do paciente a ser atualizado' })
    @ApiResponse({ status: 200, description: 'Paciente atualizado com sucesso' })
    @ApiResponse({ status: 400, description: 'Erro ao atualizar paciente' })
    updateUser(@Param('id') id: string, @Body() data: UpdateUserDto) {
        return this.cadastroService.updateUser(id, data);
    }

    //  Buscar um único paciente pelo ID
    @Get(':id')
    @ApiOperation({ summary: 'Buscar paciente pelo ID' })
    @ApiParam({ name: 'id', description: 'ID do paciente a ser buscado' })
    @ApiResponse({ status: 200, description: 'Paciente encontrado com sucesso' })
    @ApiResponse({ status: 404, description: 'Paciente não encontrado' })
    findUser(@Param('id') id: string) {
        return this.cadastroService.findUser(id);
    }

    // Listar todos os pacientes
    @Get()
    @ApiOperation({ summary: 'Listar todos os pacientes cadastrados' })
    @ApiResponse({ status: 200, description: 'Lista de pacientes retornada com sucesso' })
    @ApiResponse({ status: 204, description: 'Nenhum paciente encontrado' })
    getAll() {
        return this.cadastroService.getAll();
    }

    //  Deletar paciente pelo ID
    @Delete(':id')
    @ApiOperation({ summary: 'Deletar paciente pelo ID' })
    @ApiParam({ name: 'id', description: 'ID do paciente a ser deletado' })
    @ApiResponse({ status: 200, description: 'Paciente deletado com sucesso' })
    @ApiResponse({ status: 404, description: 'Paciente não encontrado' })
    async delUser(@Param('id') id: string) {
        const message = await this.cadastroService.delUser(id);
        console.log(message);
        return message;
    }
}
