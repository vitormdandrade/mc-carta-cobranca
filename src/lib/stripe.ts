import Stripe from "stripe";

// IMPORTANTE: nunca instanciar o Stripe no escopo do módulo.
// Construí-lo sob demanda no momento da requisição para que a chave secreta
// seja lida do ambiente quando o handler executar, não quando o módulo carregar.
export function getStripe(): Stripe {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) {
    throw new Error("STRIPE_SECRET_KEY is not set");
  }
  return new Stripe(key, {
    apiVersion: "2026-06-24.dahlia",
  });
}

// Preço único por carta, em centavos (R$49,90 = 4990 centavos).
export const PRECO_CARTA_CENTAVOS = 4990;
