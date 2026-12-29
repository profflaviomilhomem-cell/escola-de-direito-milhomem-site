import { OFERTA } from "@/config/vendas";
import manifest from "@/data/provas-digitais-manifest.json";

type AulaPublica = { readonly number: number; readonly title: string };

/**
 * Aulas 11 a 15: títulos do "Guia completo" do professor (15/12/2026). Só
 * aparecem quando `OFERTA.aulas` subir — depois de os vídeos estarem no site.
 */
const AULAS_A_LANCAR: readonly AulaPublica[] = [
  {
    number: 11,
    title:
      "Cadeia de custódia e fatos anteriores ao Pacote Anticrime (AgRg no HC 738.418/SP)",
  },
  {
    number: 12,
    title: "A perda das mídias depois da perícia (RHC 218.358/PI)",
  },
  {
    number: 13,
    title:
      "Capturas de tela, ônus da acusação e motivação (AREsp 2.967.413/RS)",
  },
  {
    number: 14,
    title:
      "Acesso policial ao celular sem ordem judicial (AgRg no HC 1.017.481/RN)",
  },
  {
    number: 15,
    title: "Prints ilícitos e extração judicial posterior (HC 1.035.054/SP)",
  },
];

const lessons: readonly AulaPublica[] = [
  ...manifest.lessons
    .filter((l) => l.number <= 10)
    .map((l) => ({ number: l.number, title: l.title })),
  ...AULAS_A_LANCAR,
].filter((l) => l.number <= OFERTA.aulas);

export type ModuloProvaDigitalPublico = {
  readonly id: string;
  readonly title: string;
  readonly desc: string;
  readonly lessons: readonly AulaPublica[];
};

const entre = (de: number, ate: number) =>
  lessons.filter((l) => l.number >= de && l.number <= ate);

/**
 * Ementa pública — módulos e títulos conferidos com o "Guia completo do curso"
 * do professor. Até 29/12/2026 os títulos não batiam com o que é dado em aula
 * (a 7 dizia "WhatsApp" e a 8 "Interceptação").
 */
export const provaDigitalModulosPublicos: readonly ModuloProvaDigitalPublico[] =
  [
    {
      id: "01",
      title: "Fundamentos",
      desc: "Cadeia de custódia e prova digital: conceitos, etapas, natureza jurídica, fontes e características.",
      lessons: entre(1, 4),
    },
    {
      id: "02",
      title: "Obtenção e técnica",
      desc: "Meios de obtenção, lacunas da lei, consequências da quebra da cadeia, código hash e duplicação forense.",
      lessons: entre(5, 8),
    },
    {
      id: "03",
      title: "Jurisprudência do STJ",
      desc: "Julgados do STJ sobre prova digital, um por aula: fatos, tese e consequências práticas.",
      lessons: entre(9, 15),
    },
  ];

/** Cards da grade na home (título + resumo por módulo). */
export const provaDigitalModuloCards = provaDigitalModulosPublicos.map((m) => ({
  id: m.id,
  title: m.title,
  desc: `${m.desc} ${m.lessons.length} aulas gravadas com vídeo editado e slides.`,
}));
