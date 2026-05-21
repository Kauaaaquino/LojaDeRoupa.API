# VÉRITAS — Loja de Roupa

Projeto full-stack com **Vue.js + Vite** (frontend) e **Node.js + Express + MongoDB** (backend).

---

## Estrutura do Projeto

```
Trabalho Final/
├── Backend/          → API REST (Node + Express + TypeScript + MongoDB)
└── LojadeRoupa/      → Frontend (Vue 3 + Vite)
```

---

## Pré-requisitos

- [Node.js](https://nodejs.org/) v18 ou superior
- [MongoDB](https://www.mongodb.com/try/download/community) rodando localmente na porta `27017`
  - Ou use [MongoDB Atlas](https://www.mongodb.com/atlas) (ajuste o `DATABASE_URL` no `.env`)

---

## 1. Configurar o Backend

```bash
cd Backend
npm install
```

### Variáveis de ambiente

O arquivo `.env` já está configurado com:

```
DATABASE_URL=mongodb://localhost:27017/Lojaderoupas
PORT=3000
JWT_SECRET=minha_chave_super_secreta
```

> ⚠️ Em produção, troque o `JWT_SECRET` por uma string longa e aleatória.

### Rodar o backend

```bash
npm run dev
```

O servidor sobe na porta **3000**.

### Criar o usuário admin

Execute este comando **uma única vez** para criar o admin padrão:

```bash
npm run create-admin
```

Credenciais criadas:
- **Email:** `admin@klk.com`
- **Senha:** `123456`

---

## 2. Configurar o Frontend

```bash
cd LojadeRoupa
npm install
npm run dev
```

O frontend sobe em **http://localhost:5173** (ou próxima porta disponível).

---

## Rotas da API

### Autenticação
| Método | Rota | Descrição |
|--------|------|-----------|
| POST | `/auth/login` | Login de usuário/admin |

### Usuários
| Método | Rota | Descrição |
|--------|------|-----------|
| POST | `/users/` | Cadastrar novo usuário |
| GET | `/users/` | Listar usuários |
| GET | `/users/:id` | Buscar usuário por ID |
| PUT | `/users/:id` | Atualizar usuário |
| DELETE | `/users/:id` | Deletar usuário |

### Carrinho
| Método | Rota | Descrição |
|--------|------|-----------|
| GET | `/cart/:userId` | Buscar carrinho do usuário |
| POST | `/cart/` | Adicionar ao carrinho |
| PUT | `/cart/:userId` | Atualizar carrinho |

### Admin (requer token JWT com role=admin)
| Método | Rota | Descrição |
|--------|------|-----------|
| GET | `/api/produtos` | Listar produtos |
| POST | `/api/produtos` | Criar produto |
| PUT | `/api/produtos/:id` | Atualizar produto |
| DELETE | `/api/produtos/:id` | Excluir produto |
| GET | `/api/usuarios` | Listar usuários (admin only) |
| PUT | `/api/usuarios/:id` | Atualizar usuário (ex: role) |
| DELETE | `/api/usuarios/:id` | Excluir usuário |

---

## Painel Administrativo

Acesse em: **http://localhost:5173/admin-login**

Use as credenciais do admin criado acima.

O painel permite:
- **Dashboard** com contagens de produtos, usuários e admins
- **Gerenciar Produtos** — criar, editar, excluir produtos
- **Gerenciar Usuários** — promover/rebaixar para admin, excluir usuários

---

## Problemas Comuns

**MongoDB não conecta:**
- Verifique se o MongoDB está rodando: `mongod --dbpath /data/db`
- Ou use o MongoDB Compass para verificar a conexão

**CORS error no frontend:**
- Certifique-se de que o backend está rodando na porta 3000
- O backend já tem `cors()` configurado para aceitar qualquer origem

**Token inválido no painel:**
- Faça logout e login novamente para obter um token atualizado com o campo `role`
