# BEWEAR® — Fullstack Challenge

> Urban Apparel E-commerce · React 19 + Node.js + Tailwind CSS

---

## 📋 Sobre o Projeto

Aplicação fullstack e-commerce para a marca **BEWEAR®**, desenvolvida como solução para o technical challenge da vaga de Fullstack Developer.

A aplicação replica fielmente o design desenvolvido no Stitch, composto por **6 páginas navegáveis** com dados servidos por uma API REST em Node.js com dados em memória.

### Páginas implementadas

| Rota | Descrição |
|------|-----------|
| `/` | **Home** — Hero, Coleções, Carrossel "Mais Vendidos", Newsletter |
| `/catalog` | **Catálogo** — Filtros por categoria/tamanho/cor, grid 3×3 com paginação |
| `/product/:id` | **Detalhe do Produto** — Galeria, seleção de cor/tamanho, carrossel de recomendações |
| `/bag` | **Sacola** — Itens, quantidade, remoção, resumo do pedido, carrossel de recomendações |
| `/checkout` | **Checkout** — Formulário de identificação, endereço, finalização com salvamento do pedido |
| `/orders` | **Pedidos** — Histórico de pedidos realizados |

---

## 🛠️ Stack Técnica

### Frontend
- **React 19** + **Vite** — build tooling moderno e rápido
- **React Router DOM v7** — client-side routing
- **Tailwind CSS v4** — estilização utility-first com design tokens customizados via diretiva `@theme`
- **Axios** — HTTP client para comunicação com o backend
- **Google Fonts** — Anton (headings) + Inter (body)

### Backend
- **Node.js 18+** + **Express.js** — API REST
- **CORS** — integração frontend/backend em desenvolvimento
- **Dados em memória** — sem banco de dados

---

## ⚙️ Pré-requisitos

- **Node.js** v18 ou superior — [download](https://nodejs.org/)
- **npm** v9+ (já incluso com Node.js)
- **Git**

Verifique sua versão:
```bash
node --version   # >= 18.0.0
npm --version    # >= 9.0.0
```

---

## 🚀 Como Rodar o Projeto

### 1. Clone o repositório

```bash
git clone <URL_DO_REPOSITORIO>
cd bewear-fullstack-challenge
```

### 2. Instale as dependências

```bash
npm install
```

> O comando `postinstall` instala automaticamente as dependências do backend e frontend.

### 3. Inicie o projeto

```bash
npm run dev
```

Backend e frontend são iniciados simultaneamente:
- **Backend:** http://localhost:3001
- **Frontend:** http://localhost:5173

> O frontend faz requisições diretamente para `http://localhost:3001/api`. Para configurar uma URL diferente, defina a variável de ambiente `VITE_API_URL`.

---

## 📁 Estrutura do Projeto

```
bewear-fullstack-challenge/
├── package.json                    # Raiz: script dev com concurrently
├── README.md
│
├── backend/                        # API REST Node.js/Express
│   ├── package.json
│   └── src/
│       ├── server.js               # Entry point, Express + CORS
│       ├── routes/
│       │   ├── products.js         # /api/products, /api/products/:id
│       │   ├── collections.js      # /api/collections
│       │   ├── cart.js             # /api/cart (CRUD + clear)
│       │   └── orders.js           # /api/orders (list + create)
│       └── data/
│           ├── products.js         # Mock data: 8 produtos
│           ├── collections.js      # Mock data: 2 coleções
│           ├── cart.js             # Mock data: sacola inicial
│           └── orders.js           # Mock data: pedidos em memória
│
└── frontend/                       # SPA React/Vite
    ├── package.json
    ├── vite.config.js
    ├── index.html
    └── src/
        ├── main.jsx
        ├── App.jsx                 # Rotas (/, /catalog, /product/:id, /bag, /checkout, /orders)
        ├── index.css               # Design tokens globais (@theme)
        ├── api/
        │   └── index.js            # Axios instance + funções de API
        ├── components/
        │   ├── layout/             # Header, Footer, CartDrawer
        │   └── ui/                 # ProductCard
        └── pages/
            ├── HomePage.jsx
            ├── CatalogPage.jsx
            ├── ProductDetailPage.jsx
            ├── BagPage.jsx
            ├── CheckoutPage.jsx
            └── OrdersPage.jsx
```

---

## 🔌 API Endpoints

Base URL: `http://localhost:3001/api`

### Produtos

```
GET  /api/products                      # Lista todos os produtos
GET  /api/products?category=outerwear   # Filtro por categoria
GET  /api/products?sort=price_asc       # Ordenação (price_asc, price_desc, newest)
GET  /api/products?search=jaqueta       # Busca por nome/subtítulo/descrição
GET  /api/products?limit=4              # Limitar resultados
GET  /api/products/:id                  # Detalhe do produto (com related IDs)
```

### Coleções

```
GET  /api/collections                   # Lista todas as coleções
```

### Sacola

```
GET     /api/cart                       # Lista itens da sacola
POST    /api/cart                       # Adicionar item (productId, color, size, price, quantity)
PUT     /api/cart/:id                   # Atualizar quantidade (quantity)
DELETE  /api/cart/:id                   # Remover item
POST    /api/cart/clear                 # Limpar sacola
```

### Pedidos

```
GET     /api/orders                     # Lista pedidos (mais recentes primeiro)
POST    /api/orders                     # Criar pedido (items, subtotal, total, shippingInfo)
```

### Health Check

```
GET     /health                         # Status do servidor
```

### Exemplo de resposta — `GET /api/products`

```json
[
  {
    "id": "nike-tech-shacket",
    "name": "Nike Tech",
    "subtitle": "Jaqueta Fleece Masculina",
    "price": 749,
    "currency": "BRL",
    "category": "outerwear",
    "badge": "Featured",
    "colors": [
      { "name": "Grafite", "colorCode": "#4a4a4a", "image": "https://..." }
    ],
    "sizes": ["P", "M", "G", "GG", "XG"],
    "images": ["https://..."],
    "description": "Eleve seu estilo casual..."
  }
]
```

### Exemplo — `POST /api/orders`

```json
{
  "id": "BW-847291",
  "items": [
    {
      "id": "cart-item-...",
      "productId": "nike-tech-shacket",
      "name": "Nike Tech",
      "price": 749,
      "quantity": 1,
      "color": "Grafite",
      "size": "M",
      "image": "https://..."
    }
  ],
  "subtotal": 749,
  "total": 749,
  "currency": "BRL",
  "shippingInfo": { "firstName": "João", "email": "joao@email.com" },
  "status": "confirmed",
  "createdAt": "2025-12-01T10:30:00.000Z",
  "estimatedDelivery": "2025-12-08"
}
```

---

## 🎨 Design System

| Token | Valor | Uso |
|-------|-------|-----|
| Brand Purple | `#6344F5` | CTAs primários |
| Brand Purple Dark | `#5236FF` | Variação escura do CTA |
| Brand Purple Hover | `#4024E6` | Hover dos CTAs roxos |
| Brand Indigo | `#5831E3` | Checkout, formulários |
| Brand Indigo Hover | `#4a28c4` | Hover do checkout |
| Text Primary | `#000000` | Títulos e body |
| Background | `#F9F9F9` | Fundo geral |
| Font Heading | Anton | Títulos e headlines |
| Font Body | Inter | Corpo de texto |

Os tokens são definidos no arquivo `frontend/src/index.css` via diretiva `@theme` do Tailwind CSS v4 e acessíveis como classes utilitárias (ex: `bg-brand-purpleDark`, `text-brand-indigo`).

---

## 🧑‍💻 Scripts Disponíveis

### Raiz do projeto

| Comando | Descrição |
|---------|-----------|
| `npm install` | Instala dependências da raiz + backend + frontend |
| `npm run dev` | Inicia backend e frontend simultaneamente |
| `npm run build` | Gera o bundle de produção do frontend |

### Backend (`/backend`)

| Comando | Descrição |
|---------|-----------|
| `npm run dev` | Inicia o servidor com nodemon (hot reload) |
| `npm start` | Inicia o servidor em produção |

### Frontend (`/frontend`)

| Comando | Descrição |
|---------|-----------|
| `npm run dev` | Inicia o servidor de desenvolvimento Vite |
| `npm run build` | Gera o bundle de produção em `dist/` |
| `npm run preview` | Preview do build de produção |
| `npm run lint` | Executa ESLint |

---

## 🎯 Funcionalidades Implementadas

- **Catálogo com paginação** — 9 itens por página, navegação com página atual destacada
- **Carrosséis cíclicos** — "Mais Vendidos" na Home, recomendações no Detalhe do Produto e na Sacola (4 por vez, navegação infinita)
- **Filtros e ordenação** — por categoria, tamanho, cor, preço (crescente/decrescente), novidades e busca textual
- **Sacola completa** — adicionar, remover, alterar quantidade, resumo com frete grátis
- **Checkout** — formulário de identificação, progresso visual, salvamento do pedido no backend
- **Histórico de pedidos** — listagem de pedidos com status, data, previsão de entrega e itens
- **Toast notification** — feedback visual ao adicionar produto ao carrinho
- **Design responsivo** — adaptação para mobile, tablet e desktop

---

## 📐 Decisões Técnicas

- **Vite** como bundler — hot reload instantâneo e build otimizado
- **Tailwind CSS v4** com `@theme` — tokens de design centralizados no CSS, sem arquivo de configuração
- **React Router v7** — rotas declarativas, navegação SPA
- **Axios** — centralizado em `src/api/index.js`, `baseURL` configurável via `VITE_API_URL`
- **Dados mock** — arquivos JS separados por domínio (products, collections, cart, orders)
- **Preço único em BRL** — todos os produtos e operações usam `currency: "BRL"`, formatador simplificado
- **Pedidos em memória** — sem banco de dados, pedidos persistem apenas durante a execução do servidor

---

## 🖥️ Requisitos de Sistema

| Requisito | Versão mínima |
|-----------|--------------|
| Node.js | 18.x |
| npm | 9.x |
| SO | Windows 10 / macOS 12 / Ubuntu 20.04 |

---

## 👤 Autor

Desenvolvido como technical challenge para a vaga de Fullstack Developer.

---

*© 2025 BEWEAR Urban Apparel. Todos os direitos reservados.*
