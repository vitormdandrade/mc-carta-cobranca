# Carta de Cobrança

**Cliente não pagou? Envie uma carta de cobrança formal em 60 segundos. R$49,90.**

Gerador de documentos formais de cobrança com validade jurídica para MEIs, autônomos e pequenos empresários brasileiros.

## Modelos disponíveis

- **Carta de Cobrança** — Notificação formal de pagamento para serviços não pagos
- **Notificação Extrajudicial** — Notificação formal para cessar conduta indevida ou exigir obrigação
- **Cobrança de Aluguel** — Notificação formal de aluguel em atraso para inquilinos

## Stack

- Next.js 16 (App Router)
- React 19
- Tailwind CSS 4
- Stripe Checkout (BRL)
- Vercel (deploy)

## Como rodar localmente

```bash
pnpm install
pnpm dev
```

Abra [http://localhost:3000](http://localhost:3000) no navegador.

## Variáveis de ambiente

Crie um arquivo `.env.local` com:

```
STRIPE_SECRET_KEY=sk_live_...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_...
STRIPE_WEBHOOK_SECRET=whsec_...
NEXT_PUBLIC_APP_URL=https://cartacobranca.vercel.app
NEXT_PUBLIC_GTM_ID=GTM-XXXXXXX
```

## Deploy

O projeto faz deploy automático pelo Vercel ao fazer push para a branch `main`.
