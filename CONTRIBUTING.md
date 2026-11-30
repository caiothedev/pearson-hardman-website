# CONTRIBUTING - ᴇɴ

How to set up, change and submit work in this repository.
See also [CONTRIBUTING.pt-br.md](./CONTRIBUTING.pt-br.md).

- [Before you start](#before-you-start)
- [Setup](#setup)
- [Workflow](#workflow)
- [Commits](#commits)
- [Pull requests](#pull-requests)
- [Checklist](#checklist)
- [Common tasks](#common-tasks)

---

## Before you start

This is a personal fan and portfolio project with no commercial use. It is not
affiliated with USA Network, NBCUniversal or Universal Content Productions.
Contributions must keep it that way:

- No photos of the actors in new portraits and no official logos or artwork.
- No real personal data. Every name, client and contract is fictional.
- Fonts and images must have a license that allows their use (see the
  Typography section of the [DESIGN](./DESING.en.md)).

Read [AGENTS.md](./AGENTS.md) for the stack, folder structure and code
conventions. They apply to people too.

## Setup

Requirements: Node.js 20.9 or newer and npm.

```bash
npm install
```

```bash
npm run dev
```

The site runs at `http://localhost:3000`. To use your own session secret for
the intranet, create a `.env.local` file (never committed):

```bash
echo "SESSION_SECRET=$(openssl rand -hex 32)" > .env.local
```

Demo credentials for `/login` are shown on the login screen itself.

## Workflow

1. Update `main` and create a branch from it:

   ```bash
   git switch main
   ```

   ```bash
   git pull
   ```

   ```bash
   git switch -c feat/short-description
   ```

2. Branch prefixes: `feat/` (new feature), `fix/` (bug), `docs/`
   (documentation), `style/` (visual only), `refactor/` (no behavior change),
   `chore/` (dependencies and config).
3. Keep each branch focused on one subject.

## Commits

- Written in **Portuguese**, lowercase, in short imperative or descriptive
  form, like the existing history: `animações de texto com framer-motion`,
  `botao de sair do dashboard`.
- One logical change per commit. Separate refactors from new features.
- Explain the *why* in the commit body when it is not obvious.
- Never commit `.env*`, `.next/`, `node_modules/` or credentials.

## Pull requests

- Target: `main`.
- Title: same style as the commits.
- Description: what changed, why, and how to check it. For visual changes,
  include a screenshot (desktop and mobile).
- Mention anything left out of scope or any follow-up needed.

## Checklist

Before opening a pull request:

- [ ] `npm run lint` passes with no new warnings.
- [ ] `npm run build` passes and routes keep their rendering type (static `○`
      or partial prerender `◐`).
- [ ] Tested in the browser at mobile width (375 px) and desktop.
- [ ] Keyboard navigation and visible focus work in the changed area.
- [ ] Animations respect `prefers-reduced-motion`.
- [ ] Texts in Brazilian Portuguese, stored in `src/_data/` when editorial.
- [ ] Documentation updated in **both** languages (`.md` and `.pt-br.md`).

## Common tasks

| Task | Where |
| --- | --- |
| Change a home text | `src/_data/site.ts` |
| Add a home section | New component in `src/_components/mainSections/`, then add it to `src/app/page.tsx` and, if it needs an anchor, to `NAV_LINKS` |
| Add a color or font token | `src/app/globals.css` (`:root` + `@theme inline`) and the DESIGN table |
| Animate a text | `FadeIn`, `SplitText` or `Stagger` from `@/_components/motion` |
| Add a user, client or contract | `src/_data/users.ts`, `clients.ts` or `contracts.ts` |
| Read intranet data | A function in `src/_lib/data.ts` that calls `getCurrentUser()` first |
| Add an external resource | Update the CSP in `next.config.ts` (and justify it in the PR) |

by caiothedev<br />
#contributing