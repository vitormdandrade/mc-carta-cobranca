import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Termos de Serviço — Carta de Cobrança",
  description:
    "Termos que regem o uso do Carta de Cobrança, incluindo pagamento, reembolso e avisos legais importantes.",
};

export default function TermsPage() {
  return (
    <main className="mx-auto w-full max-w-[760px] px-5 py-12 sm:py-16">
      <Link
        href="/"
        className="text-sm font-medium text-blue-600 transition hover:text-blue-700"
      >
        ← Voltar ao Carta de Cobrança
      </Link>

      <article className="mt-6">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
          Termos de Serviço
        </h1>
        <p className="mt-2 text-sm text-slate-500">Última atualização: 30 de junho de 2026</p>

        <p className="mt-6 text-slate-600">
          Estes termos regem o uso do Carta de Cobrança. Ao utilizar o serviço,
          você concorda com eles. Leia com atenção &mdash; especialmente o aviso
          legal, que é importante.
        </p>

        <Section title="O serviço">
          <p>
            O Carta de Cobrança gera documentos formais de cobrança com
            linguagem jurídica a partir dos dados que você informa. Você recebe
            um documento imprimível que pode baixar, salvar como PDF e enviar
            ao devedor.
          </p>
        </Section>

        <Section title="Condições de pagamento">
          <p>
            O Carta de Cobrança cobra uma taxa única de{" "}
            <span className="font-semibold text-slate-900">R$49,90</span> por
            documento, cobrada no checkout via Stripe. Os preços estão em reais
            (BRL). Seu documento é gerado imediatamente após a confirmação do
            pagamento.
          </p>
        </Section>

        <Section title="Política de reembolso">
          <p>
            Se você não ficar satisfeito, oferecemos reembolso integral em até{" "}
            <span className="font-semibold text-slate-900">7 dias</span> após a
            compra, conforme o Código de Defesa do Consumidor. Basta enviar um
            e-mail para{" "}
            <a
              href="mailto:suporte@cartacobranca.com.br"
              className="font-medium text-blue-600 hover:text-blue-700"
            >
              suporte@cartacobranca.com.br
            </a>{" "}
            e resolveremos sem burocracia.
          </p>
        </Section>

        <Section title="Não constitui assessoria jurídica">
          <p>
            O Carta de Cobrança é uma ferramenta de geração de documentos, não um
            escritório de advocacia. Os documentos produzidos são modelos
            preenchidos com as informações fornecidas por você. Não prestamos
            assessoria jurídica e o uso do serviço não cria relação
            advogado&ndash;cliente. Para orientação sobre seu caso específico,
            consulte um advogado inscrito na OAB.
          </p>
        </Section>

        <Section title="Suas responsabilidades">
          <p>
            Você é responsável pela veracidade e exatidão das informações
            fornecidas e por garantir que o documento é adequado à sua situação.
            Você concorda em utilizar o Carta de Cobrança apenas para fins
            lícitos.
          </p>
        </Section>

        <Section title="Limitação de responsabilidade">
          <p>
            O Carta de Cobrança é fornecido &ldquo;como está&rdquo;, sem
            garantias de qualquer natureza. Na máxima extensão permitida pela
            legislação brasileira, o Carta de Cobrança e seus operadores não se
            responsabilizam por quaisquer danos indiretos, incidentais ou
            consequentes decorrentes do uso do serviço. Nossa responsabilidade
            total está limitada ao valor pago por você.
          </p>
        </Section>

        <Section title="Alterações nestes termos">
          <p>
            Podemos atualizar estes termos periodicamente. O uso continuado do
            serviço após as alterações significa que você aceita os termos
            atualizados.
          </p>
        </Section>

        <Section title="Contato">
          <p>
            Dúvidas sobre estes termos? Envie um e-mail para{" "}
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
