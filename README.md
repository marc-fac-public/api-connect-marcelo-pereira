# API Connect - MVP de Gestão de Usuários

## 🎯 Objetivo da API
O projeto **API Connect** é um Produto Mínimo Viável (MVP) focado em prover uma interface back-end robusta e RESTful para o gerenciamento do ciclo de vida de usuários (CRUD - Create, Read, Update, Delete). Esta API foi estruturada aplicando o princípio da Separação de Responsabilidades (SoC), garantindo resiliência, validação de dados de entrada e padronização na comunicação via JSON.

## 🚀 Tecnologias Utilizadas
- **Node.js**: Ambiente de execução JavaScript Server-side.
- **Express.js**: Framework minimalista e escalável para rotas e middlewares.
- **Módulo Nativo Crypto**: Geração segura de identificadores únicos (UUIDv4).
- **ES Modules**: Utilização do padrão moderno de importação/exportação (`import/export`).

## 🛠 Passo a Passo para Execução Local

1. **Clone o repositório:**
   ```bash
   git clone https://github.com/marc-fac-public/api-connect-marcelo-pereira.git
   ```
2. **Acesse a pasta do projeto:**
   ```bash
   cd api-connect-users
   ```
3. **Instale as dependências:**
   ```bash
   npm install
   ```
4. **Inicie o servidor em modo de desenvolvimento:**
   ```bash
   npm run dev
   ```
   *O servidor será iniciado na porta 3000 (http://localhost:3000).*

## 📌 Endpoints (Rotas da API)

A API adota um padrão rigoroso de respostas. Em caso de sucesso, o conteúdo virá na propriedade `data`. Em caso de erro, virá na propriedade `error`.

| Verbo HTTP | Endpoint            | Responsabilidade                                   | Status Sucesso |
| ---------- | ------------------- | -------------------------------------------------- | -------------- |
| **GET**    | `/api/users`        | Retorna a listagem de todos os usuários.           | `200 OK`       |
| **GET**    | `/api/users/:id`    | Retorna os detalhes de um usuário específico.      | `200 OK`       |
| **POST**   | `/api/users`        | Cria um novo usuário (Requer `name` e `email`).    | `201 Created`  |
| **PUT/PATCH**| `/api/users/:id`  | Atualiza um usuário existente.                     | `200 OK`       |
| **DELETE** | `/api/users/:id`    | Remove um usuário do banco em memória.             | `204 No Content`|

---
*Desenvolvido como projeto prático de arquitetura back-end.*
