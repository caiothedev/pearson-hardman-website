# CONTRIBUTING - ᴘᴛ-ʙʀ

Como configurar, alterar e enviar trabalho neste repositório.
Veja também [CONTRIBUTING.md](./CONTRIBUTING.md).

- [Antes de começar](#antes-de-começar)
- [Configuração](#configuração)
- [Fluxo de trabalho](#fluxo-de-trabalho)
- [Commits](#commits)
- [Pull requests](#pull-requests)
- [Checklist](#checklist)
- [Tarefas comuns](#tarefas-comuns)

---

## Antes de começar

Este é um projeto pessoal de fã e de portfólio, sem uso comercial. Não tem
vínculo com a USA Network, a NBCUniversal ou a Universal Content Productions.
As contribuições precisam manter isso:

- Nada de fotos dos atores em novos retratos, nem logos ou artes oficiais.
- Nada de dados pessoais reais. Todo nome, cliente e contrato é fictício.
- Fontes e imagens precisam de licença que permita o uso (veja a seção
  Tipografia do [DESIGN](./DESING.pt-br.md)).

Leia o [AGENTS.pt-br.md](./AGENTS.pt-br.md) para a stack, a estrutura de pastas
e as convenções de código. Elas valem para pessoas também.

## Configuração

Requisitos: Node.js 20.9 ou mais recente e npm.

```bash
npm install
```

```bash
npm run dev
```

O site roda em `http://localhost:3000`. Para usar seu próprio segredo de sessão
na intranet, crie um arquivo `.env.local` (nunca vai para o commit):

```bash
echo "SESSION_SECRET=$(openssl rand -hex 32)" > .env.local
```

As credenciais de demonstração do `/login` aparecem na própria tela de login.

## Fluxo de trabalho

1. Atualize a `main` e crie uma branch a partir dela:

   ```bash
   git switch main
   ```

   ```bash
   git pull
   ```

   ```bash
   git switch -c feat/descricao-curta
   ```

2. Prefixos de branch: `feat/` (funcionalidade nova), `fix/` (bug), `docs/`
   (documentação), `style/` (só visual), `refactor/` (sem mudar
   comportamento), `chore/` (dependências e configuração).
3. Mantenha cada branch focada em um assunto.

## Commits

- Escritos em **português**, em minúsculas, de forma curta, no estilo do
  histórico: `animações de texto com framer-motion`,
  `botao de sair do dashboard`.
- Uma mudança lógica por commit. Separe refatorações de funcionalidades novas.
- Explique o *porquê* no corpo do commit quando não for óbvio.
- Nunca faça commit de `.env*`, `.next/`, `node_modules/` ou credenciais.

## Pull requests

- Destino: `main`.
- Título: no mesmo estilo dos commits.
- Descrição: o que mudou, por quê e como conferir. Em mudanças visuais, inclua
  captura de tela (desktop e celular).
- Cite o que ficou fora do escopo ou precisa de continuação.

## Checklist

Antes de abrir um pull request:

- [ ] `npm run lint` passa sem avisos novos.
- [ ] `npm run build` passa e as rotas mantêm o tipo de renderização (estática
      `○` ou prerender parcial `◐`).
- [ ] Testado no navegador na largura de celular (375 px) e no desktop.
- [ ] Navegação por teclado e foco visível funcionam na área alterada.
- [ ] As animações respeitam `prefers-reduced-motion`.
- [ ] Textos em português do Brasil, guardados em `src/_data/` quando
      editoriais.
- [ ] Documentação atualizada **nos dois** idiomas (`.md` e `.pt-br.md`).

## Tarefas comuns

| Tarefa | Onde |
| --- | --- |
| Mudar um texto da home | `src/_data/site.ts` |
| Adicionar uma seção na home | Novo componente em `src/_components/mainSections/`, depois incluir em `src/app/page.tsx` e, se tiver âncora, em `NAV_LINKS` |
| Adicionar um token de cor ou fonte | `src/app/globals.css` (`:root` + `@theme inline`) e a tabela do DESIGN |
| Animar um texto | `FadeIn`, `SplitText` ou `Stagger` de `@/_components/motion` |
| Adicionar usuário, cliente ou contrato | `src/_data/users.ts`, `clients.ts` ou `contracts.ts` |
| Ler dados da intranet | Uma função em `src/_lib/data.ts` que chama `getCurrentUser()` antes |
| Adicionar um recurso externo | Atualizar a CSP em `next.config.ts` (e justificar no PR) |

by caiothedev<br />
#contributing