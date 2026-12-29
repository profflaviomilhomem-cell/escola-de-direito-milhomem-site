import type { Metadata } from "next";
import Link from "next/link";

import { RegisterForm } from "@/components/auth/register-form";
import { safeRedirect } from "@/lib/auth/safe-redirect";

export const metadata: Metadata = {
  title: "Criar conta",
  description:
    "Cadastro na Escola Flávio Milhomem — escola de direito criminal, perspectiva da acusação.",
  alternates: { canonical: "/cadastro" },
  robots: { index: false, follow: false },
};

/**
 * Tela de cadastro standalone — mesma anatomia de `/entrar`. Caixa
 * central translúcida sobre o backdrop atmosférico do `(auth)`.
 */
export default async function CadastroPage({
  searchParams,
}: {
  searchParams: Promise<{ from?: string }>;
}) {
  const redirectTo = safeRedirect((await searchParams).from);
  const comprando = redirectTo.startsWith("/checkout/");

  return (
    <div className="w-full max-w-[450px]">
      <div className="bg-carbon/85 border-paper-100 border p-8 shadow-2xl backdrop-blur-md md:p-12">
        <header className="mb-8">
          <p className="text-amber font-mono text-[10px] tracking-[0.2em] uppercase">
            Criar conta
          </p>
          <h1 className="mt-3 font-serif text-3xl leading-[1.1] md:text-4xl">
            Sua conta na <em className="text-amber italic">Escola</em>.
          </h1>
          <p className="text-paper-700 mt-3 text-sm leading-relaxed">
            {comprando
              ? "Crie sua conta para continuar a compra. É com ela que você assiste às aulas."
              : "Acesso ao boletim, à calculadora e à área do aluno. Sem spam. Sem revenda de dado."}
          </p>
        </header>

        <RegisterForm redirectTo={redirectTo} />
      </div>

      <p className="text-paper-700 mt-8 text-center text-sm">
        Já tem conta?{" "}
        <Link
          href={`/entrar?from=${encodeURIComponent(redirectTo)}`}
          className="text-paper hover:text-amber font-mono text-[11px] tracking-[0.2em] uppercase transition-colors"
        >
          Entrar →
        </Link>
      </p>
    </div>
  );
}
