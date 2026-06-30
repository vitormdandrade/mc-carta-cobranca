import { NextRequest } from "next/server";
import { getStripe } from "@/lib/stripe";
import { getFieldKeys } from "@/lib/letter";
import { getTemplate, type TemplateId } from "@/lib/templates";

// O SDK Node do Stripe precisa do runtime Node.js (usa Node crypto).
export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Requisição inválida." }, { status: 400 });
  }

  const templateId = (typeof body.template === "string" ? body.template : "carta-cobranca") as TemplateId;
  const template = getTemplate(templateId);
  if (!template) {
    return Response.json({ error: `Template desconhecido: ${templateId}` }, { status: 400 });
  }

  // Coleta e limpa todos os campos deste template.
  const fieldKeys = getFieldKeys(templateId);
  const fields: Record<string, string> = {};
  for (const key of fieldKeys) {
    const value = body[key];
    if (typeof value === "string") {
      fields[key] = value.trim();
    }
  }

  // Todos os campos do template são obrigatórios. Verifica campos faltantes.
  const missing = template.fields
    .map((f) => f.name)
    .filter((name) => !fields[name]);
  if (missing.length > 0) {
    return Response.json(
      { error: `Campos obrigatórios faltando: ${missing.join(", ")}` },
      { status: 400 },
    );
  }

  const origin =
    request.headers.get("origin") ?? request.nextUrl.origin;

  try {
    const stripe = getStripe();
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      customer_email: fields.seuEmail,
      line_items: [
        {
          quantity: 1,
          price_data: {
            currency: "brl",
            unit_amount: template.priceCents,
            product_data: {
              name: template.productName,
              description: template.productDescription,
            },
          },
        },
      ],
      // Armazena o id do template e todos os campos em metadata.
      metadata: {
        template: templateId,
        ...fields,
      },
      success_url: `${origin}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/`,
    });

    return Response.json({ url: session.url });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Erro no checkout.";
    return Response.json({ error: message }, { status: 500 });
  }
}
