# 🧠 Lembra.ai

> **Fixe o que você aprendeu, para sempre.**
> Um diário de aprendizado com repetição espaçada — baseado no algoritmo SM-2.

---

## O que é isso?

Lembra.ai é uma aplicação full stack para quem quer **parar de esquecer o que aprende**. Você registra qualquer coisa — um conceito de programação, uma palavra em inglês, uma fórmula de matemática, o que for — e o sistema decide automaticamente **quando você deve revisá-la de novo**, antes que o esquecimento aconteça.

É o tipo de ferramenta que não existe só para aprender tecnologia: ela usa tecnologia para mostrar como o aprendizado real funciona.

---

## Por que esse projeto?

Todo mundo faz to-do list, blog e CRUD de produtos. Esse projeto é diferente porque tem **lógica real de negócio no backend** — não é só salvar e buscar dados. O algoritmo SM-2 calcula intervalos de revisão dinamicamente, o que significa que você vai escrever código que pensa, não apenas código que armazena.

---

## Como funciona o algoritmo?

O SM-2 (SuperMemo 2) foi criado nos anos 80 por Piotr Woźniak e é a base de apps como Anki e Duolingo.

A ideia central é a **curva do esquecimento de Ebbinghaus**: você esquece ~50% do que aprendeu em 1 hora sem revisão. O algoritmo combate isso agendando revisões no momento exato em que você está prestes a esquecer.

### Qualidade da resposta (0 a 5)

| Valor | Significado | Efeito |
|-------|-------------|--------|
| 0 | Esqueci totalmente | Reinicia o progresso do card |
| 1 | Lembrei mas foi muito difícil | Reinicia |
| 2 | Lembrei com esforço grande | Reinicia |
| 3 | Lembrei com algum esforço | Avança (intervalo cresce) |
| 4 | Lembrei tranquilo | Avança mais rápido |
| 5 | Lembrei na ponta da língua | Máxima aceleração |

### O cálculo

```typescript
// Simplificado — veja src/lib/sm2.ts para a implementação completa

if (quality >= 3) {
  if (repetitions === 0) interval = 1          // 1º acerto: revisa amanhã
  else if (repetitions === 1) interval = 6     // 2º acerto: revisa em 6 dias
  else interval = Math.round(interval * easeFactor)  // depois: cresce exponencialmente
  repetitions++
} else {
  // Errou? Volta do zero
  repetitions = 0
  interval = 1
}

// O fator de facilidade (começa em 2.5) se ajusta conforme o desempenho
easeFactor = Math.max(1.3, easeFactor + 0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02))
```

---

## Stack

| Camada | Tecnologia |
|--------|-----------|
| Framework | Next.js 14 (App Router) |
| Linguagem | TypeScript |
| Estilo | Tailwind CSS + CSS-in-JS (`jsx style`) |
| Tipografia | Syne (display) + Inter (corpo) |
| Auth | JWT manual (sem NextAuth) |
| Banco | In-memory Map (dev) → PostgreSQL + Prisma (produção) |
| Estado | React Context + hooks customizados |
| Deploy | Vercel (recomendado) |

---

## Estrutura do projeto

```
src/
├── app/
│   ├── api/
│   │   ├── auth/
│   │   │   ├── login/route.ts      # POST /api/auth/login
│   │   │   └── register/route.ts   # POST /api/auth/register
│   │   ├── cards/route.ts          # GET + POST /api/cards
│   │   ├── reviews/route.ts        # POST /api/reviews (aplica SM-2)
│   │   └── stats/route.ts          # GET /api/stats
│   ├── auth/login/page.tsx         # Tela de login e cadastro
│   ├── dashboard/
│   │   ├── layout.tsx              # Sidebar + proteção de rota
│   │   ├── page.tsx                # Painel principal
│   │   ├── learn/page.tsx          # Tela de revisão com flip de card
│   │   ├── history/page.tsx        # Histórico com filtros
│   │   └── settings/page.tsx       # Configurações e explicação do algoritmo
│   ├── layout.tsx                  # Root layout (AuthProvider)
│   ├── page.tsx                    # Redirect para /dashboard ou /auth/login
│   └── globals.css                 # Design tokens, animações globais
├── hooks/
│   ├── useAuth.tsx                 # Context de autenticação
│   └── useCards.ts                 # Hook para CRUD de cards
├── lib/
│   ├── sm2.ts                      # Algoritmo SM-2 puro (testável)
│   ├── db.ts                       # Mock database em memória
│   └── auth.ts                     # JWT, hash de senha
└── types/
    └── index.ts                    # Tipos TypeScript globais
```

---

## Rodando o projeto

### 1. Crie o projeto Next.js

```bash
npx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir --import-alias "@/*"
```

### 2. Copie os arquivos

Cole todos os arquivos deste repositório dentro da pasta `src/`.

### 3. Adicione a variável de ambiente

```bash
# .env.local
JWT_SECRET=qualquer-string-secreta-aqui
```

### 4. Rode

```bash
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000).

### 5. Login demo

Você pode usar o botão **"Usar conta demo"** na tela de login, ou criar sua própria conta.

```
Email: demo@lembra.ai
Senha: demo123
```

---

## Funcionalidades

### Autenticação
- [x] Cadastro com nome, e-mail e senha
- [x] Login com JWT (sem libs externas)
- [x] Proteção de rotas (redirect automático)
- [x] Persistência via localStorage
- [x] Multi-usuário completo

### Cards
- [x] Criar cards com conteúdo, categoria e tags
- [x] Quick-add direto do dashboard
- [x] Categorias: tecnologia, idiomas, ciências, história, arte, saúde, negócios
- [x] Nível de domínio: novo → aprendendo → revisando → dominado

### Revisão (SM-2)
- [x] Fila de cards com revisão pendente (vence hoje)
- [x] Flip animado com frente e verso do card
- [x] 4 níveis de qualidade (Esqueci / Difícil / Boa / Fácil)
- [x] Cálculo automático do próximo intervalo
- [x] Feedback imediato após cada revisão
- [x] Contagem da sessão

### Dashboard
- [x] Saudação por hora do dia
- [x] 4 métricas principais (streak, total, para revisar, revisados hoje)
- [x] Gráfico de barras dos últimos 7 dias
- [x] Breakdown de domínio com barra de progresso
- [x] CTA para iniciar revisão quando há cards pendentes

### Histórico
- [x] Lista de todos os cards com busca
- [x] Filtro por categoria e nível de domínio
- [x] Data de criação e dias até a próxima revisão

---

## Conceitos que você aprende construindo isso

| Conceito | Onde aparece |
|---------|-------------|
| Algoritmos com estado | `src/lib/sm2.ts` |
| JWT do zero | `src/lib/auth.ts` |
| Route Handlers do Next.js | `src/app/api/` |
| React Context + hooks customizados | `src/hooks/` |
| TypeScript tipado de ponta a ponta | Em tudo |
| CSS-in-JSX (Next.js style tags) | Em todas as pages |
| Design tokens com CSS variables | `globals.css` |
| Animações com CSS puro | Flip, float, slide-up, stagger |
| Proteção de rotas no App Router | `dashboard/layout.tsx` |
| Modelagem de dados (User, Card, Review) | `src/types/index.ts` |

---

## Próximos passos (evolução do projeto)

Quando se sentir confortável, avance para:

- [ ] **Banco de dados real** — Prisma + PostgreSQL (Neon ou Supabase free tier)
- [ ] **NextAuth.js** — troca o JWT manual por uma solução robusta
- [ ] **Notificações** — email ou push quando há cards para revisar
- [ ] **Import/Export** — exportar cards em `.csv` ou importar do Anki
- [ ] **Estatísticas avançadas** — curva de retenção, heatmap anual
- [ ] **PWA** — instalar como app no celular
- [ ] **Testes** — Jest para a função `calculateSM2` (é a parte mais fácil de testar)

---

## Design

O Lembra.ai usa uma paleta **dark violet** inspirada em noites de estudo intenso:

| Token | Hex | Uso |
|-------|-----|-----|
| `--bg` | `#0d0d14` | Fundo principal |
| `--bg-card` | `#13131f` | Cards e panels |
| `--accent` | `#8b5cf6` | Violeta principal |
| `--spark` | `#f59e0b` | Âmbar para streaks |
| `--success` | `#34d399` | Verde para domínio |

Fontes: **Syne** (display/títulos) + **Inter** (corpo/UI).

---

## Licença

MIT — use, modifique e aprenda à vontade.

---

*Feito para estudar. Feito para fixar. Feito para não esquecer.* 🧠