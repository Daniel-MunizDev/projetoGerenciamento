# Gerenciamento de Clínica

Projeto backend desenvolvido com **NestJS** para gerenciamento básico de uma clínica médica.

O sistema permite o **cadastro e controle de pacientes e funcionários**, com validações e banco de dados SQLite.

> ⚠️ Este projeto ainda está em **fase de desenvolvimento**. Futuramente será necessário:
>
> - Ainda falta algumas coisas
> - Relacionar tabelas de pacientes, funcionários e exames

---

## Tecnologias utilizadas

- **Node.js**
- **NestJS**
- **TypeScript**
- **Prisma ORM**
- **SQLite**
- **Insomnia / Swagger** para testes de rotas

---

## Estrutura do projeto

O sistema está dividido em módulos principais:

### Funcionários

- Cadastro de funcionários com nome, CRM, especialidade médica e médico responsável.
- Cada funcionário é identificado por um `id_funcionario`.

### Pacientes

- Cadastro de pacientes com dados pessoais, cidade, telefone, SUS e protocolo.
- Cada paciente é identificado por um `id_exame`.

---

## Rotas principais (exemplo)

### Funcionários

| Método     | Rota                | Descrição                    |
| ---------- | ------------------- | ---------------------------- |
| **POST**   | `/funcionarios`     | Cadastrar novo funcionário   |
| **GET**    | `/funcionarios`     | Listar todos os funcionários |
| **PUT**    | `/funcionarios/:id` | Atualizar um funcionário     |
| **DELETE** | `/funcionarios/:id` | Remover funcionário          |

### Pacientes

| Método     | Rota             | Descrição                   |
| ---------- | ---------------- | --------------------------- |
| **POST**   | `/pacientes`     | Cadastrar novo paciente     |
| **GET**    | `/pacientes`     | Listar todos os pacientes   |
| **PUT**    | `/pacientes/:id` | Atualizar dados do paciente |
| **DELETE** | `/pacientes/:id` | Remover paciente            |

---

## Como rodar o projeto

```bash
# Instalar dependências
npm install

# Rodar em modo desenvolvimento
npm run start:dev
```
