-- CreateTable
CREATE TABLE "User" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "id_exame" TEXT NOT NULL,
    "nome_paciente" TEXT NOT NULL,
    "data_nascimento" TEXT NOT NULL,
    "telefone" TEXT NOT NULL,
    "cidade" TEXT NOT NULL,
    "tipo" INTEGER NOT NULL DEFAULT 3,
    "sexo" TEXT NOT NULL,
    "data_cadastro" TEXT NOT NULL,
    "protocolo_id" TEXT NOT NULL,
    "cartao_sus" TEXT NOT NULL
);

-- CreateTable
CREATE TABLE "Funcionarios" (
    "id_funcionario" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "tipo" INTEGER NOT NULL DEFAULT 1,
    "medico_responsavel" TEXT NOT NULL,
    "especialidade_medica" TEXT NOT NULL,
    "nome_funcionario" TEXT,
    "crm" TEXT
);

-- CreateTable
CREATE TABLE "Exames" (
    "id_exame" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "medico_responsavel" TEXT NOT NULL,
    "data_exame" TEXT NOT NULL,
    "data_entrega_resultado" TEXT NOT NULL,
    "resultado" TEXT NOT NULL,
    "status" TEXT NOT NULL,
    "observacoes" TEXT NOT NULL,
    "tipo" INTEGER NOT NULL DEFAULT 2,
    "criado_em" TEXT NOT NULL,
    "atualizado_em" TEXT NOT NULL
);

-- CreateIndex
CREATE UNIQUE INDEX "User_telefone_key" ON "User"("telefone");
