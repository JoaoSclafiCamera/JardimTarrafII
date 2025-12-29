# Jardim Tarraf II - Sistema de Gerenciamento de Associados

Sistema web completo para gerenciamento de associados da associação Jardim Tarraf II. Permite cadastrar, visualizar, editar e excluir associados de forma simples e segura.

## Tecnologias

**Backend:**
- Node.js + Express
- MySQL (mysql2)
- JWT para autenticação

**Frontend:**
- React 18 + Vite
- Tailwind CSS
- React Router DOM
- Axios

## Estrutura do Projeto

```
├── backend/           # API REST
│   ├── config/        # Configuração do banco de dados
│   ├── middleware/    # Middleware de autenticação
│   ├── routes/        # Rotas da API
│   └── server.js      # Entrada do servidor
├── frontend/          # Aplicação React
│   └── src/
│       ├── components/  # Componentes reutilizáveis
│       ├── context/     # Context API (autenticação)
│       └── pages/       # Páginas (Login, Dashboard)
└── init.sql           # Script de criação do banco
```

## Configuração

### 1. Banco de Dados

Crie um banco MySQL e execute o script `init.sql` para criar a tabela necessária:

```sql
source init.sql
```

### 2. Backend

```bash
cd backend
npm install
```

Crie o arquivo `.env` baseado no `.env.example`:

```env
DB_HOST=localhost
DB_PORT=3306
DB_USER=seu_usuario
DB_PASSWORD=sua_senha
DB_NAME=nome_do_banco
JWT_SECRET=sua_chave_secreta_jwt
PORT=3001
```

Inicie o servidor:

```bash
npm run dev    # desenvolvimento (com hot reload)
npm start      # produção
```

### 3. Frontend

```bash
cd frontend
npm install
npm run dev
```

O frontend estará disponível em `http://localhost:5173`

## Funcionalidades

- Login com autenticação JWT
- Listagem de associados com busca por nome/CPF
- Cadastro de novos associados
- Edição de dados (endereço, telefone, email, profissão)
- Exclusão de associados com confirmação
- Interface responsiva

## API Endpoints

| Método | Rota | Descrição |
|--------|------|-----------|
| POST | `/api/auth/login` | Autenticação |
| GET | `/api/inscritos` | Listar associados |
| GET | `/api/inscritos/:id` | Buscar associado |
| POST | `/api/inscritos` | Criar associado |
| PUT | `/api/inscritos/:id` | Atualizar associado |
| DELETE | `/api/inscritos/:id` | Excluir associado |

## Autor

**João Gabriel Scalfi Camera**

## Licença

MIT
