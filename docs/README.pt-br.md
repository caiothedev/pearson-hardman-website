# DOCUMENTAÇÃO - ᴘᴛ

Esse documento referência outros markdonws da documentação do site corporativo fictício da **Pearson Hardman**, a firma de advocacia deManhattan da série *Suits*. É um projeto de fã e de portfólio, sem fins comerciais.

## Localização

O App Router usa o segmento `[locale]` em todas as rotas públicas, de autenticação, intranet e imagens sociais geradas. Os locales suportados são `pt-BR`, `en-US` e `es-ES`; `/` redireciona para o locale padrão `pt-BR`. A URL é a fonte de verdade do idioma: a troca preserva rota, query string e hash, sem depender de cookies ou armazenamento do navegador. As URLs legadas `/login`, `/forgot-password`, `/manifest` e `/dashboard` redirecionam para suas versões `pt-BR`.

`src/_i18n/locales.ts` é a fonte única dos locales suportados, nomes, bandeiras, valores Open Graph e helpers de URL. `LocaleProvider` disponibiliza o locale validado aos componentes cliente, enquanto `LocalizedLink` aplica o prefixo atual aos links internos. O seletor usa os mesmos helpers. Formatadores de número, moeda e data recebem o locale explicitamente.

A arquitetura de rotas e o serviço de locale estão prontos, mas os textos editoriais e da interface continuam em português brasileiro por enquanto. Quando as traduções começarem, crie catálogos de mensagens e mova os textos para eles; não infira traduções nem use fallback silencioso para outro locale.

## Intranet (login, clientes e contratos)

Área interna em `/{locale}/dashboard`, protegida por login. Tudo é mockado: não há banco de dados, cadastro nem envio de e-mail.

| Onde | O quê |
| --- | --- |
| `src/_data/users.ts` | Usuários (sócios, associado, assistente) com senha em texto puro, de propósito |
| `src/_data/clients.ts` | Clientes; `partnerId` aponta para o sócio responsável |
| `src/_data/contracts.ts` | Contratos; `clientId` aponta para o cliente |
| `src/_data/expenses.ts` | Custos operacionais de um ano fiscal (`EXPENSE_YEAR`), por categoria |
| `src/_lib/session.ts` | Sessão em cookie `httpOnly` assinado com HMAC (8 horas) |
| `src/_lib/data.ts` | Camada de acesso a dados: toda função confere a sessão antes de responder |
| `src/_lib/actions.ts` | Server Actions de `login` e `logout` |
| `src/proxy.ts` | Redirecionamentos por locale e redirecionamento otimista da intranet sem cookie |

Rotas: `/{locale}/login`, `/{locale}/forgot-password`, `/{locale}/dashboard`, `/{locale}/dashboard/clients`, `/{locale}/dashboard/clients/[id]`, `/{locale}/dashboard/contracts`, `/{locale}/dashboard/profile` e `/{locale}/dashboard/financial`.

A página do financeiro (`/dashboard/financial`) agrupa os contratos por status, área de prática, sócio, cliente e ano de início, e os custos de `expenses.ts` por categoria. O saldo estimado subtrai os custos do ano dos contratos iniciados no mesmo ano, já que os contratos não têm faturamento por período. Os gráficos de barras usam o `BarList` (`src/_components/dashboard/BarList.tsx`), que sempre mostra valor e percentual em texto; a barra é decorativa.
As credenciais de demonstração aparecem na própria tela de login. Para usar outro segredo de sessão, defina `SESSION_SECRET` no `.env.local`.

Com `cacheComponents` ligado, nada lê o cookie fora de um `<Suspense>`: o layout e os títulos vão no shell estático, e os dados do usuário chegam por streaming.

by caiothedev<br />
#docs