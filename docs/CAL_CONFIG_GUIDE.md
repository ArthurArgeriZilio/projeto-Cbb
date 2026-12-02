# Conectar o Cal.com no site da MK Barbearia

O agendamento é de um barbeiro só, o **Marcos**, e fica incorporado na página Agendar.

## Passo 1

Crie a conta em https://cal.com. O username que o código usa hoje é `arthur-argeri-gz0ern`.

## Passo 2

No `.env.local`:

```bash
NEXT_PUBLIC_CAL_USERNAME=arthur-argeri-gz0ern
# NEXT_PUBLIC_CAL_URL=https://cal.com/arthur-argeri-gz0ern
# NEXT_PUBLIC_CAL_SLUG_LUZES=luzes
```

Esses valores são lidos em `src/lib/cal-config.ts`. Não coloque chave de API nesse arquivo.

## Passo 3

Confira os event types:

- `corte-masculino`
- `barba`
- `corte-barba`
- `sobrancelha`

## Passo 4

```bash
npm run dev
```

Abra http://localhost:3000/agendamento no celular (ou na largura de 360 e 390 px) e no desktop.

## Passo 5

O deploy do GitHub Pages precisa das variáveis `NEXT_PUBLIC_*` no momento do build. Se mudar o username, rode o build de novo.

Site: https://arthurargerzilio.github.io/projeto-Cbb/
