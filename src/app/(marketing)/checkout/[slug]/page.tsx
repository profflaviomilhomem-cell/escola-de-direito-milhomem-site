import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";

import { CheckoutForm } from "@/components/marketing/checkout-form";
import { getSessionFromCookies } from "@/lib/auth/session";
import { userHasAccess } from "@/lib/enrollment";
import { resolveCheckoutProductSlug } from "@/lib/orders/checkout-slugs";
import { getPublishedProductBySlug } from "@/lib/marketing/catalog";
import { isPagarmeConfigured } from "@/lib/pagarme/config";
import { isCardEnabled } from "@/lib/pagarme/tokenize-card";
import { formatBRLFromCents } from "@/lib/utils";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = await getPublishedProductBySlug(slug);
  if (!product) return { title: "Checkout" };
  return {
    title: `Checkout — ${product.name}`,
    robots: { index: false, follow: false },
  };
}

export default async function CheckoutPage({ params }: Props) {
  const { slug: rawSlug } = await params;
  const slug = resolveCheckoutProductSlug(rawSlug);
  const product = await getPublishedProductBySlug(slug);
  if (!product || product.priceCents <= 0) notFound();

  const session = await getSessionFromCookies();
  if (!session) {
    // Quem compra quase sempre ainda não tem conta: cai no cadastro, que tem
    // o atalho "Já tem conta? Entrar" e devolve ao checkout nos dois casos.
    redirect(`/cadastro?from=${encodeURIComponent(`/checkout/${slug}`)}`);
  }

  const hasAccess = await userHasAccess(session.sub, slug);
  if (hasAccess) {
    redirect(`/aluno/cursos/${slug}`);
  }

  const pagarmeReady = isPagarmeConfigured();

  return (
    <section className="fm-site-page py-page max-w-2xl">
      <p className="text-amber fm-mono text-[11px] tracking-[0.22em] uppercase">
        Checkout
      </p>
      <h1 className="text-paper mt-3 font-serif text-3xl md:text-4xl">
        Finalizar matrícula
      </h1>
      <p className="text-paper-700 mt-4 text-base leading-relaxed">
        {/* A frase acompanha o que a tela realmente oferece: sem chave pública
            do Pagar.me a opção de cartão não existe, e prometer três formas
            quando só há duas é o mesmo defeito do "garantir vaga" que levava a
            um checkout fechado. */}
        {isCardEnabled()
          ? "Escolha PIX, boleto ou cartão de crédito em até 12×."
          : "Escolha PIX ou boleto."}{" "}
        Após a confirmação do pagamento, o acesso ao curso é liberado
        automaticamente na área do aluno.
      </p>

      {!pagarmeReady ? (
        <div className="border-amber/30 bg-amber/10 mt-8 border p-5 text-sm leading-relaxed">
          <p className="text-paper font-medium">
            Pagamento online temporariamente indisponível.
          </p>
          <p className="text-paper-700 mt-2">
            As inscrições ainda não abriram. Entre na lista de espera pela
            página do curso e você é avisado primeiro.
          </p>
          <Link
            href={`/cursos/${slug}`}
            className="text-amber mt-4 inline-block underline-offset-2 hover:underline"
          >
            ← Voltar ao curso
          </Link>
        </div>
      ) : (
        <div className="mt-10">
          <CheckoutForm
            productSlug={product.slug}
            productName={product.name}
            priceLabel={formatBRLFromCents(product.priceCents)}
            priceCents={product.priceCents}
            userName={session.name ?? "Aluno"}
            userEmail={session.email ?? ""}
          />
        </div>
      )}
    </section>
  );
}
