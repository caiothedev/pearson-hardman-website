# AGENTS - ᴇɴ

Rules for AI agents (Claude Code, Codex, Cursor and others) working in this
repository. Read this file, [DESIGN](./DESING.en.md) and
[docs/README.md](./docs/README.md) before changing any code.
See also [AGENTS.pt-br.md](./AGENTS.pt-br.md).

- [The project](#the-project)
- [Stack](#stack)
- [Commands](#commands)
- [Folder structure](#folder-structure)
- [Code conventions](#code-conventions)
- [Intranet and security](#intranet-and-security)
- [Content and language](#content-and-language)
- [Before finishing a task](#before-finishing-a-task)

---

## The project

A fictional corporate website for **Pearson Hardman**, the law firm from the
series *Suits*. It is a non-commercial fan and portfolio project. It has two
parts:

- **Institutional site** (`/pt-BR`): a one-page home with anchored sections.
- **Intranet** (`/pt-BR/dashboard`): a mocked internal area behind a login, with
  clients and contracts. No database, no sign-up, no e-mail.

## Stack

| Tool | Version | Notes |
| --- | --- | --- |
| Next.js | 16 (App Router, Turbopack) | `cacheComponents` and `partialPrefetching` on |
| React | 19 | Server Components by default |
| TypeScript | 5, `strict` | Alias `@/*` → `src/*` |
| Tailwind CSS | 4 | Tokens in `src/app/globals.css` (`@theme inline`) |
| framer-motion | 12 | Only via `@/_components/motion` |
| ESLint | 9 | `eslint-config-next` (core-web-vitals + typescript) |

There is no test suite. Validation is `lint` + `build` + checking the page in
the browser.

## Commands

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

`npm run build` also generates the global types `PageProps` and `LayoutProps`.
Running `tsc` before a build reports them as missing; that is expected.

## Folder structure

```text
src/
├── app/                  Routes (App Router)
│   ├── [locale]/         Localized routes and locale-aware root layout
│   ├── (root)/           Entry route (`/` → `/pt-BR`)
│   └── globals.css       Global styles
├── _components/
│   ├── mainSections/     One component per home section
│   ├── dashboard/        Intranet building blocks (Panel, PageHeader, tables)
│   ├── motion/           Text animations (framer-motion)
│   └── ui/               Primitives: Button, LinkButton, SectionHeading, styles.ts
├── _i18n/                 Supported locales, URL helpers and locale metadata
├── _data/                Mocked content and data (site, users, clients, contracts)
├── _lib/                 Session, data access layer, Server Actions, formatters
├── fonts/                ITC Blair and Nimbus Sans L via next/font/local
└── proxy.ts              Optimistic redirect for /dashboard
```

Folders starting with `_` are private: Next.js never turns them into routes.

## Code conventions

Follow the style already in the code:

- **Formatting:** 4 spaces, double quotes, **no semicolons**.
- **Components:** one per file, `export default function Name()`, file name in
  `PascalCase.tsx`. Props typed with a `type NameProps` just above.
- **Server first:** add `"use client"` only when the component needs state,
  effects, browser APIs or framer-motion. Keep client components small and
  pass server content to them as `children`.
- **Imports:** always through the alias (`@/_components/...`), never long
  relative paths.
- **Styles:** Tailwind classes using the project tokens (`bg-black-background`,
  `text-gray-500`, `font-blair`...). Do not hardcode hex colors in components.
  Use `container` and `buttonClasses()` from `@/_components/ui/styles`.
- **Comments:** in Portuguese, short, explaining *why*. Components that are not
  obvious get a `/** JSDoc */` line.
- **Animations:** use `FadeIn`, `SplitText` and `Stagger`/`StaggerItem` from
  `@/_components/motion`. Inside motion code, use `m.*`, never `motion.*`
  (`LazyMotion` runs in `strict` mode). See the Motion section of the DESIGN.
- **Accessibility:** one `h1` per page, no skipped heading levels, visible
  focus, `aria-*` on interactive widgets, contrast as in the DESIGN table.
  Dark sections use the `on-dark` class so the focus ring stays visible.

## Intranet and security

The intranet is a **mock**, but it follows real patterns. Keep them:

- Passwords in `src/_data/users.ts` are plain text **on purpose** (they are
  shown on the login screen). Never copy this pattern anywhere else.
- The session is an `httpOnly` cookie signed with HMAC (`src/_lib/session.ts`).
  The secret comes from `SESSION_SECRET` in `.env.local`.
- `proxy.ts` only checks whether the cookie **exists**. The real check is in
  `src/_lib/data.ts`: **every** data function calls `getCurrentUser()` first.
  New data access must go through this layer (`import "server-only"`).
- Never send e-mail or password to client components. Use `SessionUser`.
- Never commit `.env*` files.

## Content and language

- Current copy is in **Brazilian Portuguese**. The locale prefix in each URL
  determines `<html lang>`; translations are maintained separately.
- Editorial text lives in `src/_data/site.ts`, not inside components.
- Everything is fiction based on *Suits*. Do not use photos of the actors for
  new portraits, and keep the non-affiliation notice in the footer.
- Documentation is bilingual: every `NAME.md` (English) has a
  `NAME.pt-br.md`. When you change one, update the other.

## Before finishing a task

1. `npm run lint` with no new errors or warnings.
2. `npm run build` passing, with routes still static (`○`) or partial
   prerender (`◐`). A route turning dynamic (`ƒ`) needs a reason.
3. Check the changed page in the browser, including mobile width and
   `prefers-reduced-motion`.
4. Update the documentation (EN and PT-BR) when behavior, structure or tokens
   change.
5. Follow [CONTRIBUTING](./CONTRIBUTING.md) for branches and commits.

by caiothedev<br />
#agents