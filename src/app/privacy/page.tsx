import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Política de Privacidade — Carta de Cobrança",
  description:
    "Como o Carta de Cobrança coleta, usa e protege suas informações ao gerar documentos de cobrança.",
};

export default function PrivacyPage() {
  return (
    <main className="mx-auto w-full max-w-[760px] px-5 py-12 sm:py-16">
      <Link
        href="/"
        className="text-sm font-medium text-blue-600 transition hover:text-blue-700"
      >
        ← Voltar ao Carta de Cobrança
      </Link>

      <article className="prose-slate mt-6">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
          Política de Privacidade
        </h1>
        <p className="mt-2 text-sm text-slate-500">Última atualização: 30 de junho de 2026</p>

        <p className="mt-6 text-slate-600">
          O Carta de Cobrança (&ldquo;nós&rdquo;) ajuda MEIs, autônomos e
          pequenos empresários a gerar documentos formais de cobrança. Esta
          política explica quais informações coletamos, por que as coletamos e
          quais são suas escolhas. Mantemos tudo simples e direto.
        </p>

        <Section title="Informações que coletamos">
          <p>Ao usar o Carta de Cobrança, você fornece dados para gerar seu documento:</p>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-slate-600">
            <li>Seu nome, e-mail e CPF/CNPJ</li>
            <li>
              Dados do devedor (nome, endereço, valor devido, descrição do
              serviço e datas)
            </li>
          </ul>
          <p className="mt-3">
            Também coletamos automaticamente dados básicos de uso por meio de
            cookies e ferramentas de analytics (veja abaixo).
          </p>
        </Section>

        <Section title="Como usamos suas informações">
          <ul className="mt-2 list-disc space-y-1 pl-5 text-slate-600">
            <li>Para gerar e entregar seu documento de cobrança</li>
            <li>Para processar seu pagamento</li>
            <li>Para responder a solicitações de suporte</li>
            <li>Para entender e melhorar como o serviço é utilizado</li>
          </ul>
          <p className="mt-3">
            Não vendemos suas informações pessoais.
          </p>
        </Section>

        <Section title="Processamento de pagamentos">
          <p>
            Os pagamentos são processados com segurança pelo{" "}
            <a
              href="https://stripe.com/br/privacy"
              className="font-medium text-blue-600 hover:text-blue-700"
              target="_blank"
              rel="noopener noreferrer"
            >
              Stripe
            </a>
            . Não temos acesso aos dados completos do seu cartão. O Stripe gerencia
            os dados do cartão sob sua própria política de privacidade e
            infraestrutura compatível com PCI-DSS.
          </p>
        </Section>

        <Section title="Cookies e analytics">
          <p>
            Utilizamos Google Analytics 4 e Google Tag Manager para medir o
            tráfego e melhorar o produto. Essas ferramentas utilizam cookies que
            coletam informações anonimizadas de uso, como as páginas visitadas e
            como você chegou ao site. Você pode bloquear cookies nas
            configurações do seu navegador, embora algumas funcionalidades
            possam não operar corretamente.
          </p>
        </Section>

        <Section title="Retenção de dados">
          <p>
            Os dados dos documentos são armazenados apenas pelo tempo necessário
            para entregar seu documento e prestar suporte, sempre associados ao
            seu registro de pagamento. Você pode solicitar a exclusão dos seus
            dados a qualquer momento (veja abaixo).
          </p>
        </Section>

        <Section title="Seus direitos">
          <p>
            Nos termos da Lei Geral de Proteção de Dados (LGPD), você pode
            solicitar acesso, correção ou exclusão dos seus dados pessoais. Para
            isso, envie um e-mail para{" "}
            <a
              href="mailto:suporte@cartacobranca.com.br"
              className="font-medium text-blue-600 hover:text-blue-700"
            >
              suporte@cartacobranca.com.br
            </a>{" "}
            e responderemos prontamente.
          </p>
        </Section>

        <Section title="Alterações nesta política">
          <p>
            Podemos atualizar esta política periodicamente. Quando o fizermos,
            revisaremos a data de &ldquo;última atualização&rdquo; acima.
          </p>
        </Section>

        <Section title="Contato">
          <p>
            Dúvidas? Entre em contato pelo e-mail{" "}
            <a
              href="mailto:suporte@cartacobranca.com.br"
              className="font-medium text-blue-600 hover:text-blue-700"
            >
              suporte@cartacobranca.com.br
            </a>
            .
          </p>
        </Section>
      </article>
    </main>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-8">
      <h2 className="text-xl font-semibold text-slate-900">{title}</h2>
      <div className="mt-2 text-slate-600">{children}</div>
    </section>
  );
}
