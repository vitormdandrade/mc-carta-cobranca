import { NextRequest } from "next/server";
import type Stripe from "stripe";
import { getStripe } from "@/lib/stripe";
import { getFieldKeys } from "@/lib/letter";
import type { TemplateId } from "@/lib/templates";

// A verificação de assinatura usa Node crypto e o corpo bruto da requisição.
export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!secret) {
    return new Response("STRIPE_WEBHOOK_SECRET não configurado", { status: 500 });
  }

  const signature = request.headers.get("stripe-signature");
  if (!signature) {
    return new Response("Cabeçalho stripe-signature ausente", { status: 400 });
  }

  // O corpo bruto é necessário para verificação da assinatura — lê como texto.
  const payload = await request.text();

  let event: Stripe.Event;
  try {
    const stripe = getStripe();
    event = stripe.webhooks.constructEvent(payload, signature, secret);
  } catch (err) {
    const message = err instanceof Error ? err.message : "Assinatura inválida";
    return new Response(`Erro no webhook: ${message}`, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;
    const metadata = session.metadata ?? {};

    const templateId = (metadata.template as TemplateId) || "carta-cobranca";
    const fieldKeys = getFieldKeys(templateId);

    // Reconstrói os campos do formulário a partir dos metadata.
    const fields: Record<string, string> = {};
    for (const key of fieldKeys) {
      if (typeof metadata[key] === "string") {
        fields[key] = metadata[key];
      }
    }

    console.log(
      `[stripe-webhook] checkout.session.completed para ${session.id} ` +
        `(template: ${templateId}, cliente: ${fields.seuEmail ?? "desconhecido"})`,
    );
    // TODO: enviar a carta por e-mail aqui futuramente.
  }

  return new Response("Success", { status: 200 });
}
