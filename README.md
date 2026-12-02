# MK Barbearia

Site da **MK Barbearia** em Ribeirão Preto/SP. O agendamento é feito com o **Marcos**, dentro do próprio site, pela agenda do Cal.com.

**Site:** https://arthurargerzilio.github.io/projeto-Cbb/

## O que o site faz

- Página inicial com serviços, preços, horários, endereço e atalhos de WhatsApp, telefone e mapa
- Agenda incorporada (iframe) em `/agendamento`, com um barbeiro só
- Páginas Sobre, Contato e Loja
- Visual pensado primeiro para celular (Android e iPhone), e também para desktop
- Ícones, manifesto e service worker para adicionar à tela inicial

Não há banco de dados. O agendamento não é gravado neste projeto: ele acontece no Cal.com.

## Stack

- Next.js 15 (App Router) e TypeScript
- Tailwind CSS 4 e componentes shadcn/ui
- Export estático para GitHub Pages (`output: 'export'`)

## Como rodar

É preciso Node.js 18 ou mais novo.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Abra http://localhost:3000.

```bash
npm run build   # gera o site estático em out/
npm run lint
```

No GitHub Actions o `basePath` é `/projeto-Cbb`. No `npm run dev` local ele fica vazio.

## Variáveis de ambiente

Copie `.env.example` para `.env.local`. Nada disso deve ser commitado com senha ou chave.

| Variável | Para que serve |
| --- | --- |
| `NEXT_PUBLIC_CAL_USERNAME` | Usuário do Cal.com. O padrão atual é `arthur-argeri-gz0ern`, que já estava no código. |
| `NEXT_PUBLIC_CAL_URL` | Opcional. URL da agenda, sem barra no final. Se existir, substitui o username. |
| `NEXT_PUBLIC_CAL_SLUG_LUZES` | Opcional. Slug do serviço Luzes. Sem ele, Luzes abre a agenda geral. |
| `NEXT_PUBLIC_SITE_URL` | URL pública usada em Open Graph e sitemap. |

As variáveis `NEXT_PUBLIC_*` entram no build. Depois de mudar, rode o build de novo.

### Banco de dados

Este escopo **não usa banco**. Não há `DATABASE_URL` obrigatória e nenhum cliente Postgres foi instalado.

Se no futuro o site precisar guardar clientes ou pedidos, a preferência é **Neon** (Postgres serverless), pela variável `DATABASE_URL`. O exemplo comentado está no `.env.example`. Não commite a URL real.

## Agenda (Cal.com)

1. A página `/agendamento` incorpora `https://cal.com/<username>`.
2. Cada serviço pode apontar para um event type (`corte-masculino`, `barba`, `corte-barba`, `sobrancelha`). Esses caminhos ainda não existem na conta atual e abrem 404, então o iframe usa a agenda geral até você definir `NEXT_PUBLIC_CAL_USE_SERVICE_SLUGS=true`.
3. No celular a agenda ocupa o espaço que sobra da tela, com link **Abrir agenda em nova aba** se o iframe não servir.
4. Há um barbeiro só: **Marcos**. Não existe mais escolha entre dois profissionais. A conta do Cal.com ligada hoje ainda mostra o nome "Arthur argerl" e eventos de reunião — troque o username ou o conteúdo da agenda.

O passo a passo está em `docs/CAL_SETUP.md`.

## Dados que o site mostra

Preços, endereço, telefones, horários e redes saem de `src/data/business.ts`, com o que já existia no repositório. Não inventamos número, preço ou endereço novo.

Confirme com o dono, porque ainda apontam para o nome antigo:

- E-mail: `contato@domluisbarbearia.com`
- Instagram: https://www.instagram.com/domluis_barbearia
- Facebook: https://facebook.com/domluisbarbearia
- Username do Cal.com: `arthur-argeri-gz0ern`

Telefones usados:

- Barbearia / WhatsApp: (16) 99396-3867
- Marcos: (16) 99637-0028

Endereço: R. Genoveva Onófre Barban, 892 — Planalto Verde, Ribeirão Preto/SP, CEP 14056-340.

Horário: segunda a sexta, 9h–19h; sábado, 8h–17h; domingo, fechado.

## Deploy

Push na branch `master` dispara `.github/workflows/deploy.yml` e publica a pasta `out/` no GitHub Pages.

Detalhes em `docs/GITHUB_PAGES.md`.

## Estrutura

```
src/app/                páginas
src/components/layout/  cabeçalho, rodapé, barra de agendar
src/components/booking/ iframe do Cal.com
src/data/business.ts    serviços, horários e contato
src/lib/cal-config.ts   URL da agenda
public/                 logo, ícones, og.png, sw.js
```

## Licença

Projeto da MK Barbearia. O código foi desenvolvido por Arthur Argeri Zilio.
