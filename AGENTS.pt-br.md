# AGENTS - ᴘᴛ-ʙʀ

Regras para agentes de IA (Claude Code, Codex, Cursor e outros) que trabalham
neste repositório. Leia este arquivo, o [DESIGN](./DESING.pt-br.md) e a
[documentação](./docs/README.pt-br.md) antes de alterar qualquer código.
Veja também [AGENTS.md](./AGENTS.md).

- [O projeto](#o-projeto)
- [Stack](#stack)
- [Comandos](#comandos)
- [Estrutura de pastas](#estrutura-de-pastas)
- [Convenções de código](#convenções-de-código)
- [Intranet e segurança](#intranet-e-segurança)
- [Conteúdo e idioma](#conteúdo-e-idioma)
- [Antes de concluir uma tarefa](#antes-de-concluir-uma-tarefa)

---

## O projeto

Site corporativo fictício da **Pearson Hardman**, a firma de advocacia da série
*Suits*. É um projeto de fã e de portfólio, sem fins comerciais. Tem duas
partes:

- **Site institucional** (`/pt-BR`): uma home de página única com seções ancoradas.
- **Intranet** (`/pt-BR/dashboard`): área interna mockada, protegida por login, com
  clientes e contratos. Sem banco de dados, sem cadastro, sem e-mail.

## Stack

| Ferramenta | Versão | Observações |
| --- | --- | --- |
| Next.js | 16 (App Router, Turbopack) | `cacheComponents` e `partialPrefetching` ativos |
| React | 19 | Server Components por padrão |
| TypeScript | 5, `strict` | Alias `@/*` → `src/*` |
| Tailwind CSS | 4 | Tokens em `src/app/globals.css` (`@theme inline`) |
| framer-motion | 12 | Somente via `@/_components/motion` |
| ESLint | 9 | `eslint-config-next` (core-web-vitals + typescript) |

Não há suíte de testes. A validação é `lint` + `build` + conferir a página no
navegador.

## Comandos

```bash
npm install
```

```bash
npm run dev
```

```bash
npm run lint
```

```bash
npm run build
```

O `npm run build` também gera os tipos globais `PageProps` e `LayoutProps`.
Rodar `tsc` antes de um build acusa que eles não existem; isso é esperado.

## Estrutura de pastas

```text
src/
├── app/                  Rotas (App Router)
│   ├── [locale]/         Rotas localizadas e layout raiz que define o idioma
│   ├── (root)/           Entrada (`/` → `/pt-BR`)
│   └── globals.css       Estilos globais
├── _components/
│   ├── mainSections/     Um componente por seção da home
│   ├── dashboard/        Blocos da intranet (Panel, PageHeader, tabelas)
│   ├── motion/           Animações de texto (framer-motion)
│   └── ui/               Primitivos: Button, LinkButton, SectionHeading, styles.ts
├── _i18n/                 Locales suportados, helpers de URL e metadados
├── _data/                Conteúdo e dados mockados (site, users, clients, contracts)
├── _lib/                 Sessão, camada de acesso a dados, Server Actions, formatadores
├── fonts/                ITC Blair e Nimbus Sans L via next/font/local
└── proxy.ts              Redirecionamento otimista de /dashboard
```

Pastas que começam com `_` são privadas: o Next.js nunca as transforma em rotas.

## Convenções de código

Siga o estilo que já existe no código:

- **Formatação:** 4 espaços, aspas duplas, **sem ponto e vírgula**.
- **Componentes:** um por arquivo, `export default function Nome()`, arquivo em
  `PascalCase.tsx`. Props tipadas com um `type NomeProps` logo acima.
- **Servidor primeiro:** use `"use client"` só quando o componente precisar de
  estado, efeitos, APIs do navegador ou framer-motion. Mantenha os client
  components pequenos e passe o conteúdo do servidor como `children`.
- **Imports:** sempre pelo alias (`@/_components/...`), nunca caminhos
  relativos longos.
- **Estilos:** classes do Tailwind com os tokens do projeto
  (`bg-black-background`, `text-gray-500`, `font-blair`...). Não use cores hex
  direto nos componentes. Use `container` e `buttonClasses()` de
  `@/_components/ui/styles`.
- **Comentários:** em português, curtos, explicando o *porquê*. Componentes não
  óbvios ganham uma linha de `/** JSDoc */`.
- **Animações:** use `FadeIn`, `SplitText` e `Stagger`/`StaggerItem` de
  `@/_components/motion`. Dentro do código de animação, use `m.*`, nunca
  `motion.*` (o `LazyMotion` está em modo `strict`). Veja a seção Movimento do
  DESIGN.
- **Acessibilidade:** um `h1` por página, títulos sem saltos de nível, foco
  visível, `aria-*` em componentes interativos, contraste conforme a tabela do
  DESIGN. Seções escuras usam a classe `on-dark` para o anel de foco continuar
  visível.

## Intranet e segurança

A intranet é **mockada**, mas segue padrões reais. Mantenha-os:

- As senhas em `src/_data/users.ts` estão em texto puro **de propósito** (são
  exibidas na tela de login). Nunca copie esse padrão para outro lugar.
- A sessão é um cookie `httpOnly` assinado com HMAC (`src/_lib/session.ts`).
  O segredo vem de `SESSION_SECRET` no `.env.local`.
- O `proxy.ts` só confere se o cookie **existe**. A verificação de verdade fica
  em `src/_lib/data.ts`: **toda** função de dados chama `getCurrentUser()`
  antes. Novos acessos a dados devem passar por essa camada
  (`import "server-only"`).
- Nunca envie e-mail ou senha para client components. Use `SessionUser`.
- Nunca faça commit de arquivos `.env*`.

## Conteúdo e idioma

- Os textos atuais estão em **português do Brasil**. O prefixo da URL define
  o locale e `<html lang>`; as traduções são mantidas separadamente.
- Os textos editoriais ficam em `src/_data/site.ts`, não dentro dos componentes.
- Tudo é ficção baseada em *Suits*. Não use fotos dos atores em novos retratos e
  mantenha o aviso de não afiliação no rodapé.
- A documentação é bilíngue: todo `NOME.md` (inglês) tem um `NOME.pt-br.md`.
  Ao alterar um, atualize o outro.

## Antes de concluir uma tarefa

1. `npm run lint` sem erros ou avisos novos.
2. `npm run build` passando, com as rotas ainda estáticas (`○`) ou com
   prerender parcial (`◐`). Uma rota que vira dinâmica (`ƒ`) precisa de motivo.
3. Conferir a página alterada no navegador, inclusive na largura de celular e
   com `prefers-reduced-motion`.
4. Atualizar a documentação (EN e PT-BR) quando comportamento, estrutura ou
   tokens mudarem.
5. Seguir o [CONTRIBUTING](./CONTRIBUTING.pt-br.md) para branches e commits.

by caiothedev<br />
#agents