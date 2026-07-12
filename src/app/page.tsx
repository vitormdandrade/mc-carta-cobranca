"use client";

import { useRef, useState } from "react";
import { pushDataLayer } from "@/lib/gtm";
import {
  TEMPLATE_LIST,
  type TemplateConfig,
} from "@/lib/templates";

const PASSOS = [
  {
    icon: "📝",
    title: "Preencha os dados",
    body: "Informe seus dados, os dados do devedor e a situação. Leva cerca de um minuto.",
  },
  {
    icon: "🔒",
    title: "Pague com segurança",
    body: "Pagamento único de R$49,90 via Stripe. Sem assinatura, sem cadastro, sem surpresas.",
  },
  {
    icon: "📄",
    title: "Baixe sua carta",
    body: "Receba uma carta formal pronta para enviar. Salve como PDF e envie por e-mail ou correios.",
  },
];

export default function Home() {
  const [template, setTemplate] = useState<TemplateConfig>(TEMPLATE_LIST[0]);
  const [values, setValues] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [agreedToDisclaimer, setAgreedToDisclaimer] = useState(false);
  const formStarted = useRef(false);

  function selectTemplate(t: TemplateConfig) {
    setTemplate(t);
    setValues({});
    setError(null);
    formStarted.current = false;
  }

  function update(name: string, value: string) {
    if (!formStarted.current && value.length > 0) {
      formStarted.current = true;
      pushDataLayer({ event: "form_start" });
    }
    setValues((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    pushDataLayer({
      event: "begin_checkout",
      currency: "BRL",
      value: 49.9,
      template: template.id,
    });
    try {
      const res = await fetch("/api/create-checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ template: template.id, ...values }),
      });
      const data = await res.json();
      if (!res.ok || !data.url) {
        throw new Error(data.error || "Algo deu errado. Tente novamente.");
      }
      window.location.href = data.url;
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Algo deu errado.";
      pushDataLayer({ event: "checkout_error", error_message: message });
      setError(message);
      setLoading(false);
    }
  }

  return (
    <main className="mx-auto w-full max-w-[600px] px-5 py-12 sm:py-16">
      <header className="mb-8 text-center">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          {template.heading}
        </h1>
        <p className="mt-4 text-lg text-slate-600">
          {template.subheading}{" "}
          <span className="font-semibold text-slate-900">R$49,90.</span>
        </p>
        <div className="mt-5 flex justify-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-sm font-medium text-slate-600 shadow-sm">
            ⚡ Carta gerada em segundos
          </span>
        </div>
      </header>

      {/* ── Seletor de Template ── */}
      <div className="mb-8">
        <p className="mb-3 text-sm font-medium text-slate-500">
          Escolha o tipo de documento:
        </p>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {TEMPLATE_LIST.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => selectTemplate(t)}
              className={`flex flex-col items-center rounded-xl border p-3 text-center transition ${
                template.id === t.id
                  ? "border-blue-500 bg-blue-50 ring-2 ring-blue-500/30"
                  : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50"
              }`}
            >
              <span className="text-2xl">{t.icon}</span>
              <span className="mt-1 text-xs font-semibold text-slate-800">
                {t.name}
              </span>
              <span className="mt-0.5 text-[10px] text-slate-500 leading-tight">
                {t.description}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* ── Formulário ── */}
      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border border-slate-200 bg-white p-6 shadow-lg shadow-slate-200/50 ring-1 ring-slate-900/5 sm:p-8"
      >
        {/* Disclaimer */}
        <div className="mb-6 flex items-start gap-3 rounded-lg border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-800">
          <span className="mt-0.5 shrink-0 text-lg leading-none" aria-hidden>⚠️</span>
          <div>
            <p className="font-semibold">Aviso importante</p>
            <p className="mt-1 leading-relaxed">
              A Carta de Cobrança gera <strong>modelos de documentos</strong> baseados nas informações fornecidas por você.
              Não constitui assessoria jurídica e não cria relação advogado-cliente.
              Para situações complexas ou valores elevados, consulte um advogado.
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-5">
          {template.fields.map((field) => (
            <div key={field.name} className="flex flex-col gap-1.5">
              <label
                htmlFor={field.name}
                className="text-sm font-medium text-slate-700"
              >
                {field.label}
              </label>
              <input
                id={field.name}
                name={field.name}
                type={field.type ?? "text"}
                value={values[field.name] || ""}
                placeholder={field.placeholder}
                onChange={(e) => update(field.name, e.target.value)}
                required
                disabled={loading}
                className="w-full rounded-lg border border-slate-300 bg-slate-50/50 px-3.5 py-2.5 text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-500/30 disabled:opacity-60"
              />
            </div>
          ))}
        </div>

        {error && (
          <p className="mt-5 rounded-lg bg-red-50 px-3.5 py-2.5 text-sm text-red-700">
            {error}
          </p>
        )}

        {/* Consent checkbox */}
        <label className="mt-5 flex items-start gap-3 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 cursor-pointer hover:border-slate-300 transition-colors">
          <input
            type="checkbox"
            checked={agreedToDisclaimer}
            onChange={(e) => setAgreedToDisclaimer(e.target.checked)}
            className="mt-0.5 h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
          />
          <span className="text-sm text-slate-600 leading-relaxed">
            Li e aceito os{" "}
            <a href="/terms" target="_blank" className="font-medium text-blue-600 underline hover:text-blue-800">
              Termos de Serviço
            </a>
            . Entendo que a Carta de Cobrança gera <strong>modelos de documentos</strong> e não constitui assessoria jurídica.
            Nenhuma relação advogado-cliente é criada.
          </span>
        </label>

        <button
          type="submit"
          disabled={loading || !agreedToDisclaimer}
          className="mt-5 flex w-full items-center justify-center rounded-lg bg-blue-600 px-4 py-3 text-base font-semibold text-white shadow-sm transition hover:bg-blue-700 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500/40 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {loading ? "Redirecionando para pagamento…" : `Gerar ${template.name} — R$49,90`}
        </button>

        <p className="mt-4 flex items-center justify-center gap-1.5 text-center text-xs text-slate-500">
          <span aria-hidden>🔒</span>
          Pagamento seguro via Stripe. Sua carta é gerada instantaneamente após a
          confirmação.
        </p>
      </form>

      <section className="mt-14">
        <h2 className="text-center text-xl font-semibold text-slate-900">
          Como funciona
        </h2>
        <ol className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-3">
          {PASSOS.map((step, i) => (
            <li
              key={step.title}
              className="flex flex-col items-center rounded-xl border border-slate-200 bg-white p-5 text-center shadow-sm"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-50 text-2xl">
                <span aria-hidden>{step.icon}</span>
              </div>
              <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-blue-600">
                Passo {i + 1}
              </p>
              <h3 className="mt-1 text-base font-semibold text-slate-900">
                {step.title}
              </h3>
              <p className="mt-1.5 text-sm text-slate-600">{step.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-14">
        <h2 className="text-center text-xl font-semibold text-slate-900">
          Perguntas frequentes
        </h2>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: [
                {
                  "@type": "Question",
                  name: "O que é uma carta de cobrança e quando devo enviar?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "A carta de cobrança é um documento formal que notifica o devedor sobre um valor pendente e solicita o pagamento. Você deve enviar quando um cliente não pagou após tentativas de contato.",
                  },
                },
                {
                  "@type": "Question",
                  name: "A carta de cobrança tem validade jurídica?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Sim. A carta de cobrança é um documento formal que constitui o devedor em mora e serve como prova de tentativa de cobrança extrajudicial. Este site gera modelos de documentos — não substitui a consulta com um advogado.",
                  },
                },
                {
                  "@type": "Question",
                  name: "Preciso de advogado para enviar uma carta de cobrança?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Uma carta de cobrança extrajudicial pode ser enviada por qualquer pessoa. No entanto, para valores elevados ou casos complexos, é recomendável consultar um advogado. Este site fornece modelos, não assessoria jurídica.",
                  },
                },
                {
                  "@type": "Question",
                  name: "Meu pagamento está seguro?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Sim. Todos os pagamentos são processados pelo Stripe, um provedor com certificação PCI-DSS Nível 1. Não armazenamos dados do seu cartão.",
                  },
                },
              ],
            }),
          }}
        />
      </section>
    </main>
  );
}
