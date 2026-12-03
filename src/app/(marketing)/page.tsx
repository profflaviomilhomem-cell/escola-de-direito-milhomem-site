import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

import { InstitutionalNotice } from "@/components/marketing/institutional-notice";
import { siteConfig } from "@/config/site";
import { copy } from "@/config/copy";
import { destinoCompra } from "@/config/vendas";
import { Dossie3D } from "@/components/marketing/animation/dossie-3d";
import { BlogSection } from "@/components/marketing/blog-section";
import { TestimonialsSection } from "@/components/marketing/testimonials-section";
import { HomeStatsSection } from "@/components/marketing/home-stats-section";
import { fmTitleClamp } from "@/lib/ui/fm-title-clamp";
import { provaDigitalModuloCards } from "@/data/curso-prova-digital-publico";
import { CURSO_PRINCIPAL_PATH } from "@/data/produtos-escola";
import { getCursoPrincipal } from "@/lib/marketing/catalog";
import { JsonLd } from "@/components/shared/json-ld";
import { organizationLd, personLd } from "@/lib/seo/jsonld";

export const metadata: Metadata = {
  title: `${siteConfig.name} — ${siteConfig.tagline}`,
  description: siteConfig.description,
  alternates: { canonical: "/" },
};

export default async function HomePage() {
  const { hero, stats, manifesto, programa, professorSection, cohort } =
    copy.home;

  // Preço real do produto (banco); fallback estático quando offline.
  const { product } = await getCursoPrincipal();
  const priceDisplay = product
    ? String(Math.floor(product.priceCents / 100))
    : cohort.priceDisplay;
  const priceSuffix = product
    ? `,${String(product.priceCents % 100).padStart(2, "0")}`
    : cohort.priceSuffix;

  return (
    <>
      <JsonLd data={[personLd(), organizationLd()]} />

      <section className="fm-site-section fm-hero-under-header relative overflow-x-clip pb-10 md:pb-14 lg:flex lg:min-h-screen lg:items-center lg:overflow-visible lg:pb-0">
        <div className="fm-site-container grid w-full grid-cols-1 gap-6 lg:grid-cols-[1.12fr_1fr] lg:gap-12 xl:gap-16">
          <div className="relative z-10 flex flex-col justify-center lg:col-start-1 lg:row-start-1">
            <p className="fm-hero-fade fm-hero-fade--eyebrow text-amber mb-6 font-mono text-[10px] tracking-[0.32em] uppercase">
              {hero.eyebrow}
            </p>
            <h1
              className="fm-title-fluid fm-hero-fade fm-hero-fade--title mb-0 font-serif leading-[1.02] tracking-[0.055em] md:tracking-[0.065em] lg:mb-8"
              style={fmTitleClamp("50px", "8vw", "100px")}
            >
              {hero.titleLine1}{" "}
              <em className="text-amber italic">{hero.titleEmphasis1}</em>
              <br />
              {hero.titleLine2}{" "}
              <em className="text-amber italic">{hero.titleEmphasis2}</em>
            </h1>
          </div>

          <div className="fm-hero-fade fm-hero-fade--dossie relative z-10 mx-auto mb-4 w-full max-w-[280px] shrink-0 overflow-visible py-1 pb-8 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mb-0 lg:max-w-none lg:self-center lg:overflow-visible lg:py-0 lg:pb-0">
            <div className="lg:hidden">
              <Dossie3D compact />
            </div>
            <div className="hidden lg:block">
              <Dossie3D />
            </div>
          </div>

          <div className="relative z-20 flex flex-col justify-center lg:col-start-1 lg:row-start-2">
            <p className="fm-hero-fade fm-hero-fade--tagline text-paper-800 mb-6 max-w-2xl text-xl leading-relaxed tracking-[0.03em] italic md:mb-10 md:text-2xl lg:max-w-none">
              {hero.tagline}
            </p>
            <p className="fm-hero-fade fm-hero-fade--bio text-paper-700 mb-8 max-w-2xl text-base leading-relaxed tracking-[0.025em] md:mb-10 lg:max-w-none">
              {hero.bio}
            </p>
            {/*
              Dois CTAs, conforme blueprint da home no Livro-Guia (cap. 5.8): um
              primário para o curso e um secundário para a captura de lead.
              O `ctaSecondary` já existia em `copy.home.hero` desde sempre — o que
              faltava era renderizá-lo: a limpeza de CTAs de 18/05/2026 tirou o
              elemento do JSX e deixou a string órfã no config.
              O secundário é visualmente subordinado (contorno, sem preenchimento),
              como manda o cap. 5.5 para o botão secundário.
            */}
            <div className="fm-hero-fade fm-hero-fade--cta flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-center sm:gap-4 lg:justify-start">
              <Link
                href="#cohort"
                className="bg-paper text-carbon hover:bg-amber hover:text-carbon inline-flex w-full max-w-sm items-center justify-center gap-2 px-8 py-3.5 font-mono text-[10px] tracking-[0.18em] uppercase transition-colors sm:w-auto sm:py-4 sm:text-[11px] sm:tracking-[0.2em]"
              >
                {hero.ctaPrimary} →
              </Link>
              <Link
                href="/newsletter"
                className="border-amber/60 text-paper hover:border-amber hover:text-amber inline-flex w-full max-w-sm items-center justify-center gap-2 border px-8 py-3.5 font-mono text-[10px] tracking-[0.18em] uppercase transition-colors sm:w-auto sm:py-4 sm:text-[11px] sm:tracking-[0.2em]"
              >
                {hero.ctaSecondary}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <HomeStatsSection stats={stats} />

      <section className="fm-site-section py-16 lg:py-32">
        <div className="fm-site-container mx-auto max-w-5xl text-center">
          <h2
            data-reveal
            className="fm-title-fluid mb-10 font-serif leading-[1.12] tracking-[0.05em] md:tracking-[0.06em]"
            style={fmTitleClamp("48px", "6vw", "88px")}
          >
            {manifesto.title}{" "}
            <em className="text-amber italic">{manifesto.titleEmphasis}</em>{" "}
            {manifesto.titleEnd}
          </h2>
          <div className="mx-auto max-w-3xl space-y-6">
            {manifesto.paragraphs.map((paragraph) => (
              <p
                key={paragraph.slice(0, 48)}
                data-reveal
                className="text-paper-800 leading-[1.7]"
              >
                {paragraph}
              </p>
            ))}
          </div>
          <Link
            data-reveal
            href="/sobre"
            className="border-amber text-paper hover:text-amber mt-10 inline-block border-b font-mono text-[11px] tracking-[0.2em] uppercase transition-colors"
          >
            {manifesto.linkLabel} →
          </Link>
        </div>
      </section>

      <section id="programa" className="fm-site-section py-16 lg:py-32">
        <div className="fm-site-container">
          <h2
            data-reveal
            className="fm-title-fluid mb-16 font-serif leading-[1.1]"
            style={fmTitleClamp("40px", "5vw", "72px")}
          >
            {programa.sectionTitle}{" "}
            <em className="text-amber italic">{programa.sectionEmphasis}</em>
          </h2>
          <p
            data-reveal
            className="text-paper-600 mb-12 max-w-2xl text-sm leading-relaxed"
          >
            {programa.courseName} — ementa importada do acervo gravado do
            professor.
          </p>
          <div className="grid gap-8 md:grid-cols-2">
            {provaDigitalModuloCards.map((m) => (
              <article
                key={m.id}
                data-reveal
                className="hover:border-amber hover:bg-amber/5 border border-white/10 p-10 transition-colors"
              >
                <span className="text-amber mb-5 block font-mono text-xs tracking-[0.2em]">
                  MÓDULO {m.id}
                </span>
                <h3 className="mb-5 font-serif text-3xl">{m.title}</h3>
                <p className="text-paper-700 leading-relaxed">{m.desc}</p>
              </article>
            ))}
          </div>
          <div data-reveal className="mt-16 text-center">
            <Link
              href={`${CURSO_PRINCIPAL_PATH}#ementa-title`}
              className="bg-paper text-carbon hover:bg-amber hover:text-carbon inline-flex items-center gap-2 px-8 py-4 font-mono text-[11px] tracking-[0.2em] uppercase transition-colors"
            >
              {programa.ctaLabel}
            </Link>
          </div>
        </div>
      </section>

      <BlogSection />

      <TestimonialsSection />

      <section
        className="fm-site-section py-24"
        aria-labelledby="calc-band-title"
      >
        <div className="fm-site-container border-amber/25 flex flex-col items-start justify-between gap-8 border bg-white/[0.02] p-8 md:flex-row md:items-center md:p-10">
          <div>
            <p className="text-amber font-mono text-[10px] tracking-[0.2em] uppercase">
              {copy.home.calculadoraBand.eyebrow}
            </p>
            <h2
              id="calc-band-title"
              className="mt-3 font-serif text-3xl leading-tight md:text-4xl"
            >
              {copy.home.calculadoraBand.title}{" "}
              <em className="text-amber italic">
                {copy.home.calculadoraBand.titleEmphasis}
              </em>
            </h2>
            <p className="text-paper-700 mt-3 max-w-xl text-base leading-relaxed">
              {copy.home.calculadoraBand.lead}
            </p>
          </div>
          <Link
            href="/calculadora-de-pena"
            className="bg-amber text-carbon hover:bg-amber-soft shrink-0 px-8 py-4 font-mono text-[11px] tracking-[0.2em] uppercase transition-colors"
          >
            {copy.home.calculadoraBand.cta}
          </Link>
        </div>
      </section>

      <section id="professor" className="fm-site-section py-16 lg:py-32">
        <div className="fm-site-container">
          <div className="grid items-center gap-12 lg:grid-cols-[minmax(260px,0.9fr)_1.35fr] lg:gap-16 xl:gap-20">
            <div
              data-reveal
              className="border-amber/30 relative aspect-[3/4] overflow-hidden border"
            >
              <Image
                src="/images/professor/flavio-hero.png"
                alt={`Retrato de ${siteConfig.professor.fullName}, professor de Direito Penal`}
                fill
                sizes="(max-width: 768px) 100vw, 480px"
                className="object-cover object-top"
                priority={false}
              />
            </div>
            <div>
              <p
                data-reveal
                className="text-amber mb-4 font-mono text-[10px] tracking-[0.2em] uppercase"
              >
                {professorSection.eyebrow}
              </p>
              <h2
                data-reveal
                className="fm-title-fluid mb-10 font-serif leading-[1.1]"
                style={fmTitleClamp("40px", "5vw", "72px")}
              >
                {professorSection.titleLine1}{" "}
                <em className="text-amber italic">
                  {professorSection.titleEmphasis}
                </em>
              </h2>
              <p
                data-reveal
                className="text-paper-800 mb-7 text-lg leading-[1.8]"
              >
                {professorSection.lead}
              </p>
              <p
                data-reveal
                className="text-paper-800 mb-10 text-lg leading-[1.8]"
              >
                {professorSection.body}
              </p>
              <Link
                data-reveal
                href="/sobre"
                className="bg-paper text-carbon hover:bg-amber hover:text-carbon inline-flex items-center gap-2 px-8 py-4 font-mono text-[11px] tracking-[0.2em] uppercase transition-colors"
              >
                {professorSection.ctaLabel}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section id="cohort" className="fm-site-section py-16 lg:py-32">
        <div className="fm-site-container">
          <div
            data-reveal
            className="border-amber/30 relative my-12 border px-10 py-24 text-center"
            style={{
              background:
                "radial-gradient(circle at center, rgba(156,91,30,0.15), transparent)",
            }}
          >
            <p className="text-amber font-mono text-[10px] tracking-[0.2em] uppercase">
              {cohort.eyebrow}
            </p>
            <h2
              className="fm-title-fluid mt-6 font-serif leading-[1.1]"
              style={fmTitleClamp("40px", "5vw", "72px")}
            >
              {cohort.title}{" "}
              <em className="text-amber italic">{cohort.titleEmphasis}</em>
            </h2>
            <div className="my-8 font-serif text-7xl">
              <span className="text-paper">R$ {priceDisplay}</span>
              <small className="text-amber text-2xl">{priceSuffix}</small>
            </div>
            <p className="text-paper-600 mb-10 text-base">{cohort.note}</p>
            <Link
              href={destinoCompra("home-oferta")}
              className="bg-amber text-carbon hover:bg-amber-soft inline-flex items-center gap-2 px-16 py-5 font-mono text-[11px] tracking-[0.2em] uppercase transition-colors"
            >
              {cohort.cta}
            </Link>
            <div className="text-paper-600 mt-10 flex flex-wrap justify-center gap-10 font-mono text-[10px] tracking-[0.2em] uppercase">
              {cohort.chips.map((chip) => (
                <span key={chip}>{chip}</span>
              ))}
            </div>
            <InstitutionalNotice className="mx-auto mt-12 max-w-2xl text-center" />
          </div>
        </div>
      </section>
    </>
  );
}
