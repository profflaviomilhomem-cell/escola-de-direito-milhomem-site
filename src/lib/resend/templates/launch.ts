/**
 * Sequência de lançamento — guia 6.13. Acionada MANUALMENTE na abertura da
 * venda. 7 e-mails em 7 dias (dias 0..6). Sem gatilho falso.
 * 29/12/2026: reescrita para o curso gravado (saíram turma, vagas, encontros
 * ao vivo, data de setembro e garantia de 15 dias — nada disso é oferecido).
 */

import { OFERTA } from "@/config/vendas";

import { composeEmail, emailRoutes } from "./layout";
import type { SequenceEmailInput, SequenceTemplate } from "./types";

// L1 · dia 0 — Abertura.
const launch1: SequenceTemplate = (input: SequenceEmailInput) => {
  const r = emailRoutes(input.ctx.baseUrl);
  return composeEmail({
    input,
    subject: "As inscrições estão abertas: Prova Digital no Processo Penal",
    eyebrow: "Inscrições abertas",
    title: 'O curso <em style="color:#f1bb41;font-style:italic;">abriu</em>.',
    titleText: "O curso abriu.",
    paragraphs: [
      "As inscrições do curso Prova Digital no Processo Penal estão abertas.",
      `São ${OFERTA.aulas} aulas gravadas (${OFERTA.cargaHoraria}), com slides e certificado de conclusão. O acesso é liberado depois da confirmação do pagamento e vale por ${OFERTA.acessoMeses} meses.`,
      "Nos próximos dias eu detalho o programa e respondo às dúvidas mais comuns. Se já quiser começar, o link está abaixo.",
    ],
    ctas: [{ label: "Ver o curso", href: r.curso }],
  });
};

// L2 · dia 1 — Por que a Escola existe.
const launch2: SequenceTemplate = (input: SequenceEmailInput) => {
  const r = emailRoutes(input.ctx.baseUrl);
  return composeEmail({
    input,
    subject: "Por que esta Escola existe",
    eyebrow: "A história por trás",
    title:
      'Faltava um curso feito para a <em style="color:#f1bb41;font-style:italic;">prática</em>.',
    titleText: "Faltava um curso feito para a prática.",
    paragraphs: [
      "Em trinta anos de docência e de atuação no sistema de justiça criminal, vi a mesma lacuna se repetir: cursos que ensinam a teoria, mas não mostram como a acusação de fato se constrói — e, por isso, deixam quem defende sem entender o outro lado.",
      "A Escola nasceu para preencher esse espaço. Não com promessa vaga nem atalho que não existe, mas com método, leitura de fontes e linguagem de tribunal.",
      "Prova Digital no Processo Penal é o primeiro curso feito assim.",
    ],
    ctas: [{ label: "Conhecer o programa", href: r.curso }],
  });
};

// L3 · dia 2 — Demonstração. Sem depoimento enquanto não houver aluno real com autorização.
const launch3: SequenceTemplate = (input: SequenceEmailInput) => {
  const r = emailRoutes(input.ctx.baseUrl);
  return composeEmail({
    input,
    subject: "Não acredite em mim — teste antes de pagar",
    eyebrow: "Demonstração",
    title:
      'Não peça para acreditar. <em style="color:#f1bb41;font-style:italic;">Teste.</em>',
    titleText: "Não peça para acreditar. Teste.",
    paragraphs: [
      "O curso é novo, então não tenho depoimento de aluno para mostrar — e não vou inventar um. O que eu tenho é melhor: você pode conferir o método antes de pagar.",
      "O quiz de 20 questões da Escola está aberto a qualquer um: ele mapeia sua base em Direito Penal e Processo Penal e devolve uma trilha de estudo. O blog tem análises de decisões recentes do STJ e do STF. Se o modo de raciocinar ali fizer sentido para você, é esse o modo do curso.",
      `O que está incluído: ${OFERTA.aulas} aulas gravadas (${OFERTA.cargaHoraria}), slides de cada aula, certificado de conclusão e ${OFERTA.acessoMeses} meses de acesso.`,
    ],
    ctas: [
      { label: "Fazer o quiz de 20 questões", href: r.quiz },
      { label: "Ver o programa completo", href: r.curso },
    ],
  });
};

// L4 · dia 3 — FAQ. Espelha o FAQ de `config/copy.ts`.
const launch4: SequenceTemplate = (input: SequenceEmailInput) => {
  const r = emailRoutes(input.ctx.baseUrl);
  return composeEmail({
    input,
    subject: "As dúvidas mais comuns sobre o curso",
    eyebrow: "Perguntas frequentes",
    title:
      'Respostas diretas às <em style="color:#f1bb41;font-style:italic;">dúvidas</em> que mais chegam.',
    titleText: "Respostas diretas às dúvidas que mais chegam.",
    paragraphs: [
      "Quando começa? Assim que o pagamento é confirmado. Com PIX ou cartão, em poucos minutos; com boleto, depois da compensação.",
      `Quanto tempo preciso ter? O conteúdo gravado soma ${OFERTA.cargaHoraria}, em ${OFERTA.aulas} aulas, para assistir no seu ritmo durante ${OFERTA.acessoMeses} meses.`,
      "Substitui preparatório de concurso? Não. O curso aprofunda a prova digital no processo penal; pode complementar, mas não substitui, um preparatório generalista.",
      "A lista completa de perguntas está na página do curso. Se a sua não estiver lá, responda este e-mail.",
    ],
    ctas: [{ label: "Ver todas as perguntas", href: r.curso }],
  });
};

// L5 · dia 4 — Objeção: a garantia.
const launch5: SequenceTemplate = (input: SequenceEmailInput) => {
  const r = emailRoutes(input.ctx.baseUrl);
  return composeEmail({
    input,
    subject: "E se não for para você? A garantia responde",
    eyebrow: "Garantia",
    title: `Você tem <em style="color:#f1bb41;font-style:italic;">${OFERTA.garantiaDias} dias</em> para decidir.`,
    titleText: `Você tem ${OFERTA.garantiaDias} dias para decidir.`,
    paragraphs: [
      "A objeção mais honesta é: e se, ao entrar, eu concluir que não é o caminho certo agora? Para isso existe a garantia.",
      `Você tem ${OFERTA.garantiaDias} dias após a compra para conhecer o curso por dentro. Se decidir que não é para você, basta pedir em “Minha conta”: o valor é devolvido integralmente, conforme a política publicada em /reembolso.`,
    ],
    ctas: [
      { label: "Fazer minha inscrição", href: r.checkout },
      { label: "Ler a política de reembolso", href: r.reembolso },
    ],
  });
};

// L6 · dia 5 — Programa. Prazo ou bônus só entram aqui quando estiverem decididos e forem reais.
const launch6: SequenceTemplate = (input: SequenceEmailInput) => {
  const r = emailRoutes(input.ctx.baseUrl);
  return composeEmail({
    input,
    subject: "O que você vai estudar, aula por aula",
    eyebrow: "O programa",
    title:
      'Da cadeia de custódia aos <em style="color:#f1bb41;font-style:italic;">julgados do STJ</em>.',
    titleText: "Da cadeia de custódia aos julgados do STJ.",
    paragraphs: [
      "O curso segue uma ordem. Primeiro os fundamentos: o que é cadeia de custódia, quais são as etapas e o que torna a prova digital diferente das outras.",
      "Depois, os meios de obtenção, as lacunas da lei, o que acontece quando a cadeia se quebra e para que serve o código hash.",
      "Por fim, a jurisprudência: cada aula examina um julgado do STJ — os fatos, a tese e o que muda na prática.",
    ],
    ctas: [{ label: "Ver a ementa completa", href: r.curso }],
  });
};

// L7 · dia 6 — Encerramento da série.
const launch7: SequenceTemplate = (input: SequenceEmailInput) => {
  const r = emailRoutes(input.ctx.baseUrl);
  return composeEmail({
    input,
    subject: "Meu último e-mail sobre o curso",
    eyebrow: "Encerramento",
    title:
      'Este é o <em style="color:#f1bb41;font-style:italic;">último</em> e-mail desta série.',
    titleText: "Este é o último e-mail desta série.",
    paragraphs: [
      "Nos últimos dias eu mostrei o que é o curso, para quem ele serve e como funciona a garantia. Este é o último e-mail sobre o assunto.",
      "Se ainda resta uma dúvida, responda este e-mail. Se a decisão já está tomada, o link abaixo leva direto à inscrição.",
      "Seja qual for sua escolha, obrigado por acompanhar. Nos vemos no curso, ou no próximo Bastidor da Acusação.",
    ],
    ctas: [{ label: "Fazer minha inscrição", href: r.checkout }],
  });
};

/** Passos da sequência LAUNCH, em ordem (dias 0..6). */
export const LAUNCH_TEMPLATES: SequenceTemplate[] = [
  launch1,
  launch2,
  launch3,
  launch4,
  launch5,
  launch6,
  launch7,
];
