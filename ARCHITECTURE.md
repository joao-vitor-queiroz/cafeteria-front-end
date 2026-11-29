# Arquitetura — Cafeteria Front-End

> **Stack:** Next.js 16 (App Router) · React 19 · TypeScript 5 · Tailwind CSS 4 · TanStack Query v5 · Zustand v5 · Back4App (Parse REST)

---

## Sumário

1. [Visão Geral](#visão-geral)
2. [Stack & Dependências](#stack--dependências)
3. [Estrutura de Pastas](#estrutura-de-pastas)
4. [Camadas da Arquitetura](#camadas-da-arquitetura)
5. [Fluxo de Dados](#fluxo-de-dados)
6. [Roteamento & Páginas](#roteamento--páginas)
7. [API Routes (BFF)](#api-routes-bff)
8. [Componentes](#componentes)
9. [Estado Global](#estado-global)
10. [Serviços](#serviços)
11. [Hooks Customizados](#hooks-customizados)
12. [Design System](#design-system)
13. [Segurança](#segurança)
14. [Variáveis de Ambiente](#variáveis-de-ambiente)
15. [Scripts](#scripts)

---

## Visão Geral

A aplicação é o front-end de uma cafeteria artesanal. Segue o padrão **BFF (Backend for Frontend)**: o browser nunca se comunica diretamente com o Back4App — toda chamada ao banco passa pelos **Route Handlers do Next.js** que rodam no servidor, mantendo as credenciais protegidas.

```
Browser → Next.js App (Route Handlers / BFF) → Back4App (Parse REST API)
```

---

## Stack & Dependências

| Categoria | Tecnologia | Versão |
|---|---|---|
| Framework | Next.js (App Router + Turbopack) | 16.4.6 |
| UI | React | 19.3.0 |
| Linguagem | TypeScript | ^5 |
| Estilo | Tailwind CSS | 4.3.3 |
| Data fetching | TanStack Query (React Query) | ^5.108.4 |
| Estado global | Zustand | ^5.1.0 |
| HTTP Client | Axios | ^1.21.1 |
| Backend / BaaS | Back4App (Parse REST API) | — |
| Linting | ESLint + eslint-config-next | 16.4.6 |

---

## Estrutura de Pastas

```
cafeteria-front-end/
├── public/                      # Assets estáticos servidos diretamente
│   └── images/
│
├── src/
│   ├── app/                     # Next.js App Router — páginas e rotas de API
│   │   ├── layout.tsx           # Root Layout (fontes, providers globais)
│   │   ├── page.tsx             # Página inicial "/"
│   │   ├── loading.tsx          # UI de carregamento global (Suspense)
│   │   ├── error.tsx            # Boundary de erro global
│   │   ├── not-found.tsx        # Página 404
│   │   ├── globals.css          # Tokens CSS, fontes, animações globais
│   │   │
│   │   ├── api/                 # ★ BFF — Route Handlers (servidor)
│   │   │   ├── auth/
│   │   │   │   ├── login/       # POST  /api/auth/login
│   │   │   │   ├── logout/      # POST  /api/auth/logout
│   │   │   │   ├── signup/      # POST  /api/auth/signup
│   │   │   │   ├── session/     # GET   /api/auth/session
│   │   │   │   └── password-reset/ # POST /api/auth/password-reset
│   │   │   ├── products/        # GET/POST /api/products
│   │   │   ├── clientes/        # GET/POST /api/clientes
│   │   │   ├── ingredientes/    # GET/POST /api/ingredientes
│   │   │   └── cartoes-fidelidade/ # GET/POST /api/cartoes-fidelidade
│   │   │
│   │   ├── login/               # Página /login
│   │   ├── cadastro/            # Página /cadastro
│   │   ├── recuperar-senha/     # Página /recuperar-senha
│   │   ├── cartao-fidelidade/   # Página /cartao-fidelidade
│   │   ├── clientes/            # Página /clientes
│   │   ├── ingredientes/        # Página /ingredientes
│   │   └── pedidos/             # Página /pedidos (Gestão e relação N:N com Produtos)
│   │
│   ├── components/              # Componentes React
│   │   ├── ui/                  # ★ Design System — primitivos reutilizáveis
│   │   │   ├── button.tsx
│   │   │   ├── input.tsx
│   │   │   ├── card.tsx
│   │   │   ├── modal.tsx
│   │   │   ├── alert.tsx
│   │   │   ├── badge.tsx
│   │   │   ├── error-message.tsx
│   │   │   └── index.ts         # Barrel export
│   │   │
│   │   ├── orders/              # Gestão de Pedidos (N:N com Produto)
│   │   │   ├── order-card.tsx
│   │   │   ├── order-product-item.tsx
│   │   │   ├── order-status-badge.tsx
│   │   │   ├── new-order-modal.tsx
│   │   │   └── orders-view.tsx
│   │   │
│   │   ├── common/              # Layout compartilhado
│   │   │   ├── navbar.tsx
│   │   │   ├── header.tsx
│   │   │   └── footer.tsx
│   │   │
│   │   ├── home/                # Seções da página inicial
│   │   │   └── hero-section.tsx
│   │   │
│   │   ├── auth/                # Formulários de autenticação
│   │   │   ├── auth-card.tsx
│   │   │   ├── login-form.tsx
│   │   │   ├── signup-form.tsx
│   │   │   └── password-reset-form.tsx
│   │   │
│   │   ├── products/
│   │   │   └── product-card.tsx
│   │   │
│   │   ├── loyalty/
│   │   │   ├── loyalty-card.tsx
│   │   │   ├── loyalty-list.tsx
│   │   │   └── loyalty-summary.tsx
│   │   │
│   │   ├── clients/
│   │   │   └── client-list.tsx
│   │   │
│   │   └── ingredients/
│   │       ├── ingredient-item.tsx
│   │       └── ingredient-list.tsx
│   │
│   ├── constants/               # Constantes imutáveis da aplicação
│   │   ├── theme.ts             # Paleta de cores e tokens tipados
│   │   └── nav-links.ts         # Links de navegação
│   │
│   ├── hooks/                   # Hooks customizados (data-fetching)
│   │   ├── use-auth.ts
│   │   ├── use-products.ts
│   │   ├── use-clients.ts
│   │   ├── use-ingredients.ts
│   │   └── use-loyalty-cards.ts
│   │
│   ├── lib/                     # Clientes e utilitários de infraestrutura
│   │   ├── env.ts               # Validação e acesso às env vars (server-only)
│   │   ├── parse.ts             # Cliente Parse configurado
│   │   ├── back4app.ts          # Helpers de chamada à API do Back4App
│   │   ├── auth-server.ts       # Utilitários de sessão server-side
│   │   └── react-query.ts       # Singleton do QueryClient (SSR-safe)
│   │
│   ├── providers/               # Providers React globais
│   │   ├── index.tsx            # Composição de todos os providers
│   │   └── query-provider.tsx   # QueryClientProvider (TanStack Query)
│   │
│   ├── services/                # Camada de serviço (HTTP para o BFF)
│   │   ├── auth.service.ts
│   │   ├── products.service.ts
│   │   ├── client.service.ts
│   │   ├── ingredients.service.ts
│   │   └── loyalty.service.ts
│   │
│   ├── stores/                  # Estado global (Zustand)
│   │   ├── use-auth-store.ts    # Usuário autenticado em memória
│   │   └── use-cart-store.ts    # Carrinho de compras
│   │
│   └── types/                   # Tipagens TypeScript globais
│       ├── index.ts             # Product, CartItem, ApiResponse, ApiError
│       ├── auth.ts              # AuthUser, AuthSession
│       ├── client.ts            # Client
│       ├── ingredient.ts        # Ingredient
│       └── loyalty.ts           # LoyaltyCard
│
├── .env.local                   # Credenciais (nunca commitado)
├── .env.example                 # Template de variáveis (commitado)
├── next.config.ts
├── tsconfig.json
├── eslint.config.mjs
└── package.json
```

---

## Camadas da Arquitetura

```mermaid
flowchart TD
    Browser["Browser / React 19"]
    QueryCache["TanStack Query\n(Cache & Sync)"]
    ZustandStore["Zustand Stores\n(Cart · Auth)"]
    Services["Services Layer\n(auth/products/loyalty…)"]
    BFF["BFF — Next.js Route Handlers\n/api/auth/* · /api/products\n/api/clientes · /api/ingredientes\n/api/cartoes-fidelidade"]
    EnvLib["lib/env.ts\n(server-only credentials)"]
    Back4App["Back4App\n(Parse REST API)"]

    Browser --> QueryCache
    Browser --> ZustandStore
    QueryCache --> Services
    Services --> BFF
    BFF --> EnvLib
    EnvLib --> Back4App
```

---

## Fluxo de Dados

### Leitura (GET)

```
Componente
  → Hook (use-products.ts)
    → TanStack Query [queryFn]
      → Service (products.service.ts)
        → fetch('/api/products')           ← browser → servidor Next.js
          → Route Handler                  ← servidor Next.js
            → back4app.ts + env.ts        ← credenciais seguras
              → Back4App REST API         ← resposta JSON
```

### Escrita (POST/PATCH/DELETE)

```
Componente
  → Hook (mutation)
    → Service
      → fetch('/api/...')  [body JSON]
        → Route Handler valida + sanitiza
          → Back4App REST API
```

### Autenticação

```
Login Form
  → auth.service.ts → POST /api/auth/login
    → Route Handler: valida credenciais no Back4App
      → Set-Cookie (HttpOnly session token)
        → useAuthStore.setUser() — estado em memória
```

---

## Roteamento & Páginas

| Rota | Arquivo | Descrição |
|---|---|---|
| `/` | `app/page.tsx` | Home: Hero Section + produtos em destaque |
| `/login` | `app/login/page.tsx` | Formulário de login |
| `/cadastro` | `app/cadastro/page.tsx` | Formulário de cadastro |
| `/recuperar-senha` | `app/recuperar-senha/page.tsx` | Recuperação de senha |
| `/cartao-fidelidade` | `app/cartao-fidelidade/page.tsx` | Painel do cartão fidelidade |
| `/clientes` | `app/clientes/page.tsx` | Lista de clientes |
| `/ingredientes` | `app/ingredientes/page.tsx` | Gestão de ingredientes |
| `/pedidos` | `app/pedidos/page.tsx` | Gestão de pedidos e relação N:N com produtos |

---

## API Routes (BFF)

Todas as rotas rodam **exclusivamente no servidor** — as credenciais do Back4App jamais chegam ao bundle do browser.

| Método | Endpoint | Função |
|---|---|---|
| `POST` | `/api/auth/login` | Autenticar usuário |
| `POST` | `/api/auth/logout` | Encerrar sessão |
| `POST` | `/api/auth/signup` | Criar novo usuário |
| `GET` | `/api/auth/session` | Verificar sessão ativa |
| `POST` | `/api/auth/password-reset` | Enviar e-mail de recuperação |
| `GET/POST` | `/api/products` · `/api/produtos` | Listar / criar produtos (Classe Produto do Back4App) |
| `GET/POST` | `/api/clientes` | Listar / criar clientes |
| `GET/POST` | `/api/ingredientes` | Listar / criar ingredientes |
| `GET/POST` | `/api/cartoes-fidelidade` | Listar / criar cartões fidelidade |

---

## Componentes

### UI Primitivos — `src/components/ui/`

Importados via barrel export: `import { Button, Input, Card, Modal, Badge, Alert } from '@/components/ui'`

| Componente | Variantes principais |
|---|---|
| `Button` | `primary` · `secondary` · `outline` · `destructive` · `marinho` · `ghost` |
| `Input` | label, error, helperText, ícones laterais, acessibilidade ARIA |
| `Card` | `default` · `paper` · `white` · `marinho` · `outline` · `interactive` |
| `Modal` | Tamanhos sm/md/lg, ESC para fechar, backdrop blur, foco aprisionado |
| `Badge` | Variantes de cor por categoria |
| `Alert` | `error` · `warning` · `info` · `neutral` |
| `ErrorMessage` | Mensagem de erro inline padronizada |

### Componentes de Domínio

| Pasta | Componente | Responsabilidade |
|---|---|---|
| `common` | `Navbar` | Cabeçalho sticky com logo, nav links, sessão e menu mobile |
| `common` | `Footer` | Rodapé com ano dinâmico (`'use client'`) |
| `home` | `HeroSection` | Headline, busca e SVG 3D da xícara com animação de vapor |
| `auth` | `LoginForm` | Formulário de login com validação |
| `auth` | `SignupForm` | Formulário de cadastro |
| `auth` | `PasswordResetForm` | Recuperação de senha |
| `products` | `ProductCard` | Card de produto com Badge e ações |
| `loyalty` | `LoyaltyCard` | Card de fidelidade (variante `marinho`) |
| `clients` | `ClientList` | Listagem de clientes |
| `ingredients` | `IngredientList` | Listagem de ingredientes |

---

## Estado Global

### `useCartStore` (Zustand)

Gerencia o carrinho de compras **em memória** (não persiste em `localStorage`).

| Ação | Descrição |
|---|---|
| `addItem(product, qty, notes)` | Adiciona ou incrementa item no carrinho |
| `removeItem(itemId)` | Remove item pelo ID |
| `updateQuantity(itemId, qty)` | Atualiza quantidade (remove se qty ≤ 0) |
| `clearCart()` | Esvazia o carrinho |
| `getTotalItems()` | Total de unidades |
| `getTotalPrice()` | Valor total calculado |

### `useAuthStore` (Zustand)

Mantém o usuário autenticado em memória após verificação de sessão via cookie HttpOnly.

| Estado | Tipo |
|---|---|
| `user` | `AuthUser \| null` |
| `setUser(user)` | Popula o estado após login/session check |
| `clearUser()` | Limpa ao fazer logout |

---

## Serviços

A camada de serviços isola as chamadas HTTP ao BFF. Os componentes **nunca chamam `fetch` diretamente**.

```
src/services/
├── auth.service.ts       → /api/auth/*
├── products.service.ts   → /api/products
├── client.service.ts     → /api/clientes
├── ingredients.service.ts → /api/ingredientes
└── loyalty.service.ts    → /api/cartoes-fidelidade
```

---

## Hooks Customizados

Encapsulam `useQuery` / `useMutation` do TanStack Query, expondo uma API simples para os componentes.

```ts
// Exemplo de uso
const { data: products, isLoading, error } = useProducts();
const { mutate: login, isPending } = useLogin();
```

| Hook | Arquivo | Query Key |
|---|---|---|
| `useProducts` | `use-products.ts` | `['products']` |
| `useLogin` / `useLogout` / `useSignup` | `use-auth.ts` | `['auth', 'session']` |
| `useClients` | `use-clients.ts` | `['clients']` |
| `useIngredients` | `use-ingredients.ts` | `['ingredients']` |
| `useLoyaltyCards` | `use-loyalty-cards.ts` | `['loyalty-cards']` |

---

## Design System

Definido em `src/constants/theme.ts` e tokenizado em `src/app/globals.css` via CSS Custom Properties e `@theme` do Tailwind v4.

### Paleta de Cores

| Token | Hex | Uso |
|---|---|---|
| `marinho` | `#1E2782` | Cabeçalho, títulos, primário |
| `petroleo` | `#1E5B82` | Botões de ação, links |
| `terracota` | `#823B1E` | Alertas, destaques quentes |
| `ocre` | `#82591E` | Rótulos, subtítulos |
| `areia` | `#D7B079` | Bordas, separadores, acentos dourados |
| `papel` | `#FBF5EA` | Background principal |
| `linho` | `#F1E4CC` | Superfícies suaves |
| `tinta` | `#2A1D10` | Texto padrão |
| `cinza-quente` | `#6B5A45` | Texto secundário |

### Tipografia

| Fonte | Uso | Classe Tailwind |
|---|---|---|
| **Fraunces** (serif) | Títulos, logo, h1–h6 | `font-serif` |
| **DM Sans** (sans) | Corpo, menus, labels | `font-sans` |

### Animações CSS

| Classe | Keyframe | Uso |
|---|---|---|
| `.hero-steam` | `vapor` (translateY + opacity) | Vapor da xícara no Hero Section |

---

## Segurança

| Prática | Implementação |
|---|---|
| Credenciais nunca no browser | `src/lib/env.ts` usa `process.env` server-side; `NEXT_PUBLIC_` não é usado |
| BFF obrigatório | Toda chamada ao Back4App passa pelo Route Handler do Next.js |
| Sessão via cookie HttpOnly | O token de autenticação é armazenado em cookie, não em `localStorage` |
| Validação no servidor | Route Handlers validam e sanitizam payload antes de chamar o Back4App |
| Menor privilégio | Chaves REST são restritas à operação necessária |
| Sem dados sensíveis em erros | Mensagens de erro retornadas ao cliente são genéricas |

---

## Variáveis de Ambiente

Copie `.env.example` para `.env.local` e preencha os valores reais.

```bash
# .env.local  — NUNCA commitar este arquivo

BACK4APP_APP_ID=sua_app_id_aqui
BACK4APP_REST_API_KEY=sua_rest_api_key_aqui
BACK4APP_API_URL=https://parseapi.back4app.com
```

> As variáveis **não** têm prefixo `NEXT_PUBLIC_` — elas só existem no servidor.

---

## Scripts

```bash
npm run dev      # Servidor de desenvolvimento com Turbopack (http://localhost:3000)
npm run build    # Build de produção
npm run start    # Inicia o servidor de produção
npm run lint     # Lint com ESLint
npx tsc --noEmit # Verificação de tipos TypeScript sem gerar arquivos
```

---

*Documento gerado em 2026-11-29. Mantenha atualizado a cada nova feature ou refatoração relevante.*
