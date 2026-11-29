# Cafeteria Front-End

> Projeto final da disciplina de Programação Front-End.

Aplicação moderna para cardápio e gerenciamento de pedidos de cafeteria artesanal, desenvolvida com foco em escalabilidade, código limpo, componentização e segurança por padrão (*secure by default*).

---

## 👥 Participantes da Equipe

- **Fernando Erivan**
- **Cayo Nunes dos Santos**
- **João Vitor Queiroz**
- **Suedson Junior**
- **Kaio Gabriel**

---

## 📋 Checklist de Requisitos do Projeto

| Requisito Avaliado | Status | Detalhamento da Implementação |
|---|:---:|---|
| **Tema profissional e não-clichê** (sem tutoriais de Netflix/Pokédex/etc.) | `[x] Atendido` | Tema de **Cafeteria Artesanal**, com design editorial elegante (Fraunces + DM Sans), paleta de cerâmica e café (`#1E2782`, `#1E5B82`, `#823B1E`, `#82591E`, `#D7B079`, `#FBF5EA`, `#2A1D10`). |
| **Back-end com Banco de Dados** (Back4App) | `[x] Atendido` | Conexão com **Back4App (Parse REST API)** através de padrão **BFF** (`src/app/api/*`), isolando credenciais e protegendo chamadas no servidor (`src/lib/parse.ts`). |
| **Autenticação:** Login | `[x] Atendido` | Rota `/login` conectada com `/api/auth/login` e sessão HTTP-only no Back4App. |
| **Autenticação:** Logout | `[x] Atendido` | Endpoint `/api/auth/logout`, revogando a sessão remota e limpando cookies de autenticação. |
| **Autenticação:** Esqueci minha senha | `[x] Atendido` | Rota `/recuperar-senha` conectada com `/api/auth/password-reset` usando a API nativa `/requestPasswordReset` do Back4App. |
| **CRUD Completo:** Entidade 1 (Pedidos) | `[x] Atendido` | Rota `/pedidos`: **Create** (modal N:N com produtos), **Read** (tempo real e métricas), **Update** (ciclo de status e edição completa em modal) e **Delete** (exclusão física permanente no Back4App com modal de confirmação). |
| **CRUD Completo:** Entidade 2 (Produtos) | `[x] Atendido` | Rota `/produtos`: **Create** (modal de novo produto), **Read** (cards/tabela com filtros por categoria e busca), **Update** (edição modal) e **Delete** (exclusão com modal de confirmação). |
| **Exibição de outras entidades** (1 por participante) | `[x] Atendido` | Entidade `Cliente` em `/clientes`, Entidade `Ingrediente` em `/ingredientes` (estoque e alérgenos) e Entidade `CartaoFidelidade` em `/cartao-fidelidade`. |
| **Uso de TanStack Query ou SWR** | `[x] Atendido` | **Ambos implementados:** `@tanstack/react-query` v5 (`use-orders.ts` com cache invalidation) e `swr` v2 (`src/app/produtos/page.tsx`). |
| **Pelo menos 1 tela por participante** com Next Router | `[x] Atendido` | Mais de 7 telas interligadas via Next Router (`next/link` na `Navbar` global): `/`, `/produtos`, `/pedidos`, `/clientes`, `/ingredientes`, `/cartao-fidelidade` e `/login` / `/cadastro` / `/recuperar-senha`. |
| **Gerenciamento de Estado Global** (Redux/Zustand) | `[x] Atendido` | Implementado com **Zustand**: `useAuthStore` (usuário autenticado da sessão) e `useCartStore` (carrinho de compras, quantidades e total acumulado). |
| **CSS caprichado e funcional** | `[x] Atendido` | Estilização sofisticada e responsiva com **Tailwind CSS 4** e componentes atômicos próprios do Design System (`Button`, `Card`, `Modal`, `Badge`, `Input`). |

---

## 🚀 Tecnologias Utilizadas

- **[Next.js](https://nextjs.org/)** (App Router) — Framework React com Server-Side Rendering (SSR) e otimizações automáticas.
- **[React](https://react.dev/)** — Biblioteca para construção de interfaces reativas e declarativas.
- **[Tailwind CSS](https://tailwindcss.com/)** — Framework de estilização utilitária para designs responsivos.
- **[TanStack Query (React Query v5)](https://tanstack.com/query/latest)** — Gerenciamento de estado assíncrono, cache inteligente e sincronização de dados de API.
- **[Zustand](https://zustand.docs.pmnd.rs/)** — Gerenciamento de estado global leve e atômico (utilizado para o carrinho e preferências).
- **[TypeScript](https://www.typescriptlang.org/)** — Tipagem estática para previsibilidade e redução de erros em tempo de desenvolvimento.

---

## 📁 Estrutura de Pastas

A arquitetura foi desenhada para garantir **baixo acoplamento, alta coesão e facilidade de manutenção**:

```text
cafeteria-front-end/
├── docs/                   # Documentações de apoio e assets de design
├── design-system1/         # Especificações visuais e paleta de cores
├── public/                 # Arquivos estáticos (ícones, imagens)
├── src/
│   ├── app/                # Rotas do Next.js (App Router)
│   │   ├── layout.tsx      # Layout raiz com injeção de Providers e Header
│   │   ├── page.tsx        # Página principal com cardápio interativo
│   │   ├── loading.tsx     # Skeleton de carregamento instantâneo
│   │   ├── error.tsx       # Error Boundary seguro (sem vazamento de dados)
│   │   ├── not-found.tsx   # Página 404 personalizada
│   │   └── globals.css     # Estilos globais e tokens Tailwind
│   ├── components/         # Componentes reutilizáveis de interface
│   │   ├── ui/             # Componentes base (Button, etc.)
│   │   ├── common/         # Componentes estruturais (Header, etc.)
│   │   └── products/       # Componentes de domínio de produtos (ProductCard)
│   ├── hooks/              # Custom hooks (ex: useProducts com TanStack Query)
│   ├── lib/                # Configurações de clientes (react-query singleton/SSR)
│   ├── providers/          # Provedores de contexto (AppProviders, QueryProvider)
│   ├── services/           # Camada de comunicação com APIs e dados
│   ├── stores/             # Stores Zustand (ex: useCartStore)
│   └── types/              # Tipos TypeScript compartilhados
├── eslint.config.mjs       # Configuração de linting
├── next.config.ts          # Configurações do Next.js
├── package.json            # Dependências e scripts do projeto
├── tsconfig.json           # Configurações do compilador TypeScript
└── README.md               # Documentação do projeto
```

---

## 🔒 Princípios de Segurança e Qualidade Adotados

1. **Isolamento de Cache no Servidor (SSR):** O cliente do TanStack Query no servidor gera uma nova instância por requisição, prevenindo qualquer compartilhamento de cache ou vazamento de dados entre diferentes usuários.
2. **Tratamento Seguro de Erros:** O componente `error.tsx` intercepta falhas sem expor stack traces ou dados sensíveis de infraestrutura no cliente.
3. **Privacidade e Menor Privilégio:** A store de carrinho do Zustand não armazena credenciais nem dados sensíveis em `localStorage`.
4. **Prevenção de Vulnerabilidades:** Arquivo `.gitignore` configurado para impedir o envio acidental de `.env`, segredos, dependências e artefatos de sistema.

---

## 💻 Como Rodar o Projeto Localmente

### Pré-requisitos
- **Node.js** v20 ou superior
- **npm** (ou gerenciador de sua preferência)

### Passo a Passo

1. **Instalar dependências:**
   ```bash
   npm install
   ```

2. **Iniciar o servidor de desenvolvimento:**
   ```bash
   npm run dev
   ```

3. **Acessar no navegador:**
   Abra [http://localhost:3000](http://localhost:3000).

4. **Verificar integridade do código (Lint):**
   ```bash
   npm run lint
   ```

5. **Gerar build de produção:**
   ```bash
   npm run build
   ```
