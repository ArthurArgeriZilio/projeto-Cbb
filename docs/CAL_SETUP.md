# Agenda Cal.com — MK Barbearia

O site marca horário com o **Marcos** por um iframe do Cal.com. Não há segundo barbeiro e não há banco de dados.

## 1. Conta

1. Entre em https://cal.com
2. Use o username da agenda. O projeto já aponta para `arthur-argeri-gz0ern`.
3. Se a agenda do Marcos for outra, troque `NEXT_PUBLIC_CAL_USERNAME` no `.env.local` (veja `.env.example`) e faça o build de novo.

Também dá para definir a URL inteira em `NEXT_PUBLIC_CAL_URL`, sem barra no final. Exemplo: `https://cal.com/arthur-argeri-gz0ern`.

## 2. Serviços

Crie estes event types no Cal.com, com os mesmos slugs:

| Serviço | Slug | Duração no site | Preço no site |
| --- | --- | --- | --- |
| Corte Masculino | `corte-masculino` | 45 min | R$ 35 |
| Barba | `barba` | 30 min | R$ 30 |
| Corte + Barba | `corte-barba` | 75 min | R$ 60 |
| Sobrancelha | `sobrancelha` | 15 min | R$ 15 |
| Luzes | opcional | 90 min | R$ 80 |

Luzes não tem slug no código. Sem `NEXT_PUBLIC_CAL_SLUG_LUZES`, o botão abre a agenda geral.

Os preços e as durações vêm de `src/data/business.ts` (os mesmos da homepage anterior).

## 3. Como aparece no site

- A homepage e cada serviço levam a `/agendamento?service=...`
- O iframe usa tema escuro (`theme=dark`)
- No celular a agenda preenche o restante da tela, sem rolagem dupla da página
- O link **Abrir agenda em nova aba** fica sempre visível
- Hoje o iframe abre a agenda geral. A conta `arthur-argeri-gz0ern` ainda não tem os slugs dos serviços (eles respondem 404) e o perfil aparece como "Arthur argerl", com eventos de reunião. Quando os event types existirem, defina `NEXT_PUBLIC_CAL_USE_SERVICE_SLUGS=true` para o link direto de cada serviço.

## 4. Teste

```bash
npm run dev
```

Abra http://localhost:3000/agendamento e confira se a agenda do username carrega. Se o username estiver errado, o iframe mostra a página do Cal.com e o link externo continua utilizável.

## Aparência no Cal.com

Em Settings → Appearance, um dourado próximo de `#e8bc5c` combina com o logo. O fuso é America/Sao_Paulo.
