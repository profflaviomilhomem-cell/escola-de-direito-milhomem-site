import type { Metadata } from "next";

import { LegalPage } from "@/components/marketing/legal-page";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Política de Reembolso",
  description:
    "Política de Reembolso da Escola Flávio Milhomem — 7 dias de garantia, pedido pela Eduzz.",
  alternates: { canonical: "/reembolso" },
};

/**
 * Política de Reembolso — calibrada para a persona Mariana (Cap 8.4
 * do livro-guia). Texto final passa pela assessoria jurídica.
 */
export default function ReembolsoPage() {
  return (
    <LegalPage
      eyebrow="Política institucional"
      title="Política de Reembolso"
      lastUpdated="03 de dezembro de 2026"
      draftNotice="Documento em revisão pela assessoria jurídica. A redação final pode ajustar termos sem alterar as garantias abaixo."
      sections={[
        {
          id: "garantia-7-dias",
          number: 1,
          title: "7 dias de garantia",
          body: (
            <>
              <p>
                Você tem 7 dias corridos a partir da compra para pedir o
                reembolso integral, sem precisar justificar, como garante o art.
                49 do Código de Defesa do Consumidor.
              </p>
              <p className="mt-4">
                Nesse período, você recebe 100% do valor pago de volta, pelo
                mesmo meio do pagamento.
              </p>
            </>
          ),
        },
        {
          id: "apos-7-dias",
          number: 2,
          title: "Depois de 7 dias",
          body: (
            <p>
              Todo o conteúdo do curso fica disponível desde o primeiro dia. Por
              isso, depois dos 7 dias de garantia não há reembolso automático.
              Situações excepcionais (por exemplo, problema de saúde) podem ser
              avaliadas caso a caso pelo e-mail abaixo.
            </p>
          ),
        },
        {
          id: "como-solicitar",
          number: 3,
          title: "Como solicitar",
          body: (
            <>
              <p>
                A compra é feita e processada pela Eduzz. O jeito mais rápido é
                pedir o reembolso pela própria Eduzz, na sua área de compras,
                com o e-mail usado na compra.
              </p>
              <p className="mt-4">
                Se preferir, escreva para{" "}
                <a
                  className="text-amber underline-offset-2 hover:underline"
                  href={`mailto:${siteConfig.contact.email}`}
                >
                  {siteConfig.contact.email}
                </a>{" "}
                com o assunto <em>“Reembolso · [seu nome]”</em>, informando o
                e-mail usado na compra. Não precisa anexar comprovante.
              </p>
            </>
          ),
        },
        {
          id: "prazo-devolucao",
          number: 4,
          title: "Prazo de devolução",
          body: (
            <p>
              A devolução é feita pela Eduzz, pelo mesmo meio do pagamento
              (cartão, PIX ou boleto), nos prazos da Eduzz e da operadora do
              cartão. No cartão, o estorno pode aparecer em até duas faturas.
            </p>
          ),
        },
        {
          id: "casos-excepcionais",
          number: 5,
          title: "Casos não reembolsáveis",
          body: (
            <p>
              Não cabe reembolso em casos de violação destes Termos
              (compartilhamento de credenciais, distribuição não autorizada do
              conteúdo, fraude no pagamento). Decisões nesse sentido são
              comunicadas por escrito e podem ser revisadas mediante novo
              contraditório.
            </p>
          ),
        },
        {
          id: "duvidas",
          number: 6,
          title: "Dúvidas",
          body: (
            <p>
              Em caso de dúvida sobre prazos, valores ou aplicação desta
              política, escreva para{" "}
              <a
                className="text-amber underline-offset-2 hover:underline"
                href={`mailto:${siteConfig.contact.email}`}
              >
                {siteConfig.contact.email}
              </a>
              . Respondemos em até dois dias úteis.
            </p>
          ),
        },
      ]}
    />
  );
}
