import { NextRequest } from "next/server";
import { getStripe } from "@/lib/stripe";
import {
  getFieldKeys,
  renderTemplateHtml,
} from "@/lib/letter";
import type { TemplateId } from "@/lib/templates";

export const runtime = "nodejs";

export async function GET(request: NextRequest) {
  const sessionId = request.nextUrl.searchParams.get("session_id");
  if (!sessionId) {
    return Response.json({ error: "session_id não informado." }, { status: 400 });
  }

  let session;
  try {
    const stripe = getStripe();
    session = await stripe.checkout.sessions.retrieve(sessionId);
  } catch {
    return Response.json({ error: "Sessão não encontrada." }, { status: 404 });
  }

  // Só entrega a carta quando o pagamento estiver confirmado.
  if (session.payment_status !== "paid") {
    return Response.json(
      { error: "Pagamento não concluído para esta sessão." },
      { status: 402 },
    );
  }

  const metadata = session.metadata ?? {};
  const templateId = (metadata.template as TemplateId) || "carta-cobranca";

  // Coleta os campos deste template.
  const fieldKeys = getFieldKeys(templateId);
  const fields: Record<string, string> = {};
  for (const key of fieldKeys) {
    if (typeof metadata[key] === "string") {
      fields[key] = metadata[key];
    }
  }

  // Validação básica — exige ao menos o nome.
  if (!fields.seuNome) {
    return Response.json(
      { error: "Dados da carta não encontrados nesta sessão." },
      { status: 422 },
    );
  }

  const html = renderTemplateHtml(templateId, fields);

  // Retorna um documento HTML independente e imprimível. A página de sucesso
  // renderiza em um iframe; o "Salvar como PDF" do navegador faz a exportação.
  // O parâmetro `download` serve como anexo.
  const asDownload = request.nextUrl.searchParams.get("download") === "1";

  // Nome do arquivo baseado no template.
  const filenames: Record<string, string> = {
    "carta-cobranca": "carta-de-cobranca.html",
    "notificacao-extrajudicial": "notificacao-extrajudicial.html",
    "cobranca-aluguel": "cobranca-de-aluguel.html",
  };
  const filename = filenames[templateId] || "documento.html";

  const headers: Record<string, string> = {
    "Content-Type": "text/html; charset=utf-8",
    "Cache-Control": "no-store",
  };
  if (asDownload) {
    headers["Content-Disposition"] =
      `attachment; filename="${filename}"`;
  }

  return new Response(html, { status: 200, headers });
}
