# DOCUMENTATION - ᴇɴ

This document references other Markdown files within the documentation for the fictional corporate website of **Pearson Hardman**, the Manhattan law firm from the series *Suits*. This is a fan project intended for a portfolio and is not for commercial use.

## Localization

The App Router uses a `[locale]` segment for every public, auth, intranet and generated social-image route. Supported locale identifiers are `pt-BR`, `en-US` and `es-ES`; `/` redirects to the default `pt-BR` route. The locale in the URL is authoritative, so switching languages preserves the current route, query string and hash without relying on cookies or browser storage. Legacy `/login`, `/forgot-password`, `/manifest` and `/dashboard` URLs redirect to their `pt-BR` equivalents.

`src/_i18n/locales.ts` is the single source of truth for supported locales, labels, flags, Open Graph locale values and URL helpers. `LocaleProvider` exposes the validated locale to client components, while `LocalizedLink` applies the current prefix to internal links. The language switcher uses the same helpers. Number, currency and date formatters receive the locale explicitly.

The routing and locale service are in place, but editorial and interface copy remains in Brazilian Portuguese for now. Add translated message catalogs and move strings into them when translation work begins; do not infer a translation or silently fall back to another locale.

## Intranet (login, clients and contracts)

Internal area at `/{locale}/dashboard`, behind a login. Everything is mocked: no database, no sign-up, no e-mail.

| Where | What |
| --- | --- |
| `src/_data/users.ts` | Users (partners, an associate, an assistant) with plain-text passwords, on purpose |
| `src/_data/clients.ts` | Clients; `partnerId` points to the responsible partner |
| `src/_data/contracts.ts` | Contracts; `clientId` points to the client |
| `src/_data/expenses.ts` | Operating costs for one fiscal year (`EXPENSE_YEAR`), by category |
| `src/_lib/session.ts` | Session in an `httpOnly` cookie signed with HMAC (8 hours) |
| `src/_lib/data.ts` | Data access layer: every function checks the session before answering |
| `src/_lib/actions.ts` | `login` and `logout` Server Actions |
| `src/proxy.ts` | Locale-aware redirects and optimistic intranet redirect when there is no cookie |

Routes: `/{locale}/login`, `/{locale}/forgot-password`, `/{locale}/dashboard`, `/{locale}/dashboard/clients`, `/{locale}/dashboard/clients/[id]`, `/{locale}/dashboard/contracts`, `/{locale}/dashboard/profile` and `/{locale}/dashboard/financial`.

The financial page (`/dashboard/financial`) groups the contracts by status, practice area, partner, client and start year, and the costs in `expenses.ts` by category. The estimated balance subtracts that year's costs from the contracts started in the same year, since contracts have no per-period billing. Its bar charts use `BarList` (`src/_components/dashboard/BarList.tsx`), which always shows the value and percentage as text; the bar is decorative.
Demo credentials are listed on the login screen. To use a different session secret, set `SESSION_SECRET` in `.env.local`.

With `cacheComponents` on, nothing reads the cookie outside a `<Suspense>` boundary: the layout and headings ship in the static shell, and user data streams in.

by caiothedev<br />
#docs