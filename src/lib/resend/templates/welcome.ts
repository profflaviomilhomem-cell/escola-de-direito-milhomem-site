/**
 * Sequência de boas-vindas — guia 6.13.
 * Acionada no duplo opt-in. 5 e-mails em 10 dias (dias 0/2/4/7/10).
 *
 * Tom: Sábio + Cuidador (copy.ts), erudito acessível. Compliance-safe —
 * a Escola em primeiro plano, o cargo nunca como isca de venda.
 */

import { OFERTA } from "@/config/vendas";

import { composeEmail, emailRoutes } from "./layout";
import type { SequenceEmailInput, SequenceTemplate } from "./types";

// E1 · dia 0 — Bem-vindo + download da isca.
const welcome1: SequenceTemplate = (input: SequenceEmailInput) => {
  const r = emailRoutes(input.ctx.baseUrl);
  return composeEmail({
    input,
    // 24/08/2026: o assunto dizia "seu material está aqui" e o CTA era "Baixar
    // o material". Não existe arquivo: a tabela LeadMagnet está vazia e nenhum
    // PDF foi produzido. Prometer download que não entrega queima a lista no
    // primeiro e-mail. Volta a prometer quando os PDFs existirem.
    subject: "Sua inscrição no Bastidor da Acusação está confirmada",
    eyebrow: "Bastidor da Acusação",
    title:
      'Bem-vindo ao <em style="color:#f1bb41;font-style:italic;">Bastidor da Acusação</em>.',
    titleText: "Bem-vindo ao Bastidor da Acusação.",
    paragraphs: [
      "Sua inscrição está confirmada. A partir de agora você recebe, a cada quinze dias, análise de decisões recentes do STJ e do STF em matéria penal, leitura recomendada e o que se move na Escola — sem filler, sem spam.",
      // 24/08/2026: este parágrafo prometia um material em finalização e
      // apontava para a calculadora. Os dois PDFs gratuitos foram cancelados
      // pelo Flávio (ficam para um segundo lançamento) e a calculadora saiu de
      // cena a pedido dele. A entrada da lista passa a ser o quiz, que existe,
      // é de direito penal e devolve um diagnóstico na hora.
      "Se você ainda não fez, comece pelo quiz de 20 questões: ele mapeia onde está sua base em Direito Penal e Processo Penal e devolve, na hora, uma trilha de estudo. Leva poucos minutos.",
      "E o blog da Escola tem análises de decisões recentes do STJ e do STF, lidas pelo que mudam na prática — é a melhor amostra do método que você vai encontrar aqui.",
      "Guarde este e-mail. Nos próximos dias eu escrevo de novo, contando quem sou e por que a perspectiva da acusação muda o modo de estudar Direito Penal.",
    ],
    ctas: [
      { label: "Fazer o quiz (20 questões)", href: r.quiz },
      { label: "Ler o blog da Escola", href: r.blog },
    ],
  });
};

// E2 · dia 2 — Quem é Flávio (bio + vídeo de 3 min).
const welcome2: SequenceTemplate = (input: SequenceEmailInput) => {
  const r = emailRoutes(input.ctx.baseUrl);
  return composeEmail({
    input,
    // 24/08/2026: prometia um vídeo de três minutos gravado para esta série. O
    // único vídeo publicado é o de abertura do canal, provisório (site.ts,
    // `edicaoLancamentoVideoId`, marcado como "trocar quando houver vídeo da
    // edição"). Sai o vídeo do e-mail; volta quando o vídeo-convite for gravado.
    subject: "Quem escreve para você",
    eyebrow: "Quem dá as aulas",
    title:
      'Antes de seguirmos, deixe eu me <em style="color:#f1bb41;font-style:italic;">apresentar</em>.',
    titleText: "Antes de seguirmos, deixe eu me apresentar.",
    paragraphs: [
      "Sou Flávio Milhomem. Leciono Direito Penal e Processo Penal há trinta anos, sou autor de obras adotadas em graduação e em preparação para concursos, e me formei academicamente na Universidade Católica Portuguesa e na École Nationale de la Magistrature, na França.",
      "A Escola nasceu porque, em três décadas dentro do sistema de justiça criminal, vi a mesma lacuna se repetir: cursos que ensinam a teoria e não mostram como a acusação de fato se constrói.",
      "A trajetória completa, com credenciais verificáveis e os vínculos institucionais descritos com transparência, está na página Sobre.",
    ],
    ctas: [{ label: "Ler a biografia", href: r.sobre }],
  });
};

// E3 · dia 4 — Por que o lado da acusação importa (artigo-tese).
const welcome3: SequenceTemplate = (input: SequenceEmailInput) => {
  const r = emailRoutes(input.ctx.baseUrl);
  return composeEmail({
    input,
    subject: "Por que estudar Direito Penal pelo lado da acusação",
    eyebrow: "A tese da Escola",
    title:
      'Para defender bem, é preciso entender como a <em style="color:#f1bb41;font-style:italic;">acusação pensa</em>.',
    titleText: "Para defender bem, é preciso entender como a acusação pensa.",
    paragraphs: [
      "A maioria dos cursos de direito criminal ensina para a prova. Poucos ensinam para a prática — e quase nenhum parte de quem constrói a denúncia.",
      "Não basta dominar a teoria. Para sustentar uma tese, é preciso saber como a prova é produzida, por que cada linha da acusação é escrita daquela forma e quais precedentes a sustentam. Esse recorte raramente aparece com densidade nos cursos generalistas.",
      "É esse raciocínio que sustenta o blog da Escola: análise de decisões recentes do STJ e do STF, lidas pelo que elas mudam na prática — não pelo resumo de ementa. É a melhor porta de entrada para o método que você vai encontrar aqui.",
    ],
    ctas: [{ label: "Ler o blog da Escola", href: r.blog }],
  });
};

// E4 · dia 7 — O curso (apresentação).
const welcome4: SequenceTemplate = (input: SequenceEmailInput) => {
  const r = emailRoutes(input.ctx.baseUrl);
  return composeEmail({
    input,
    subject: "O curso de prova digital da Escola",
    eyebrow: "Curso gravado",
    title:
      'O que há dentro de <em style="color:#f1bb41;font-style:italic;">Prova Digital no Processo Penal</em>.',
    titleText: "O que há dentro de Prova Digital no Processo Penal.",
    paragraphs: [
      "O curso da Escola trata de um problema concreto: quando uma prova digital vale, e quando ela cai. Prints, extrações de celular, interceptações, mídias — e o caminho que cada uma precisa percorrer até o processo.",
      `São ${OFERTA.aulas} aulas gravadas (${OFERTA.cargaHoraria}), com slides. Começa pela cadeia de custódia, passa pelos meios de obtenção e pelo código hash, e termina em julgados do STJ, um por aula.`,
      `Você assiste no seu ritmo, por ${OFERTA.acessoMeses} meses. A ementa completa está na página do curso.`,
    ],
    ctas: [{ label: "Ver a ementa", href: r.curso }],
  });
};

// E5 · dia 10 — Para quem é, e para quem não é.
const welcome5: SequenceTemplate = (input: SequenceEmailInput) => {
  const r = emailRoutes(input.ctx.baseUrl);
  return composeEmail({
    input,
    subject: "Este curso é para você?",
    eyebrow: "Antes de decidir",
    title:
      'Para quem é — e para quem <em style="color:#f1bb41;font-style:italic;">não</em> é.',
    titleText: "Para quem é — e para quem não é.",
    paragraphs: [
      "É para quem atua, ou quer atuar, no processo penal e precisa discutir prova digital com método: advogados criminalistas, delegados, membros do Ministério Público e magistrados.",
      "Não é preparatório para concurso, e não ensina a operar programa de perícia. É um curso jurídico: conceitos, lei e jurisprudência.",
      "Se fizer sentido, a página do curso tem a ementa e as condições. Se preferir só acompanhar o Bastidor da Acusação, também está ótimo — você continua recebendo as edições quinzenais.",
    ],
    ctas: [{ label: "Conhecer o curso", href: r.curso }],
  });
};

/** Passos da sequência WELCOME, em ordem (dias 0/2/4/7/10). */
export const WELCOME_TEMPLATES: SequenceTemplate[] = [
  welcome1,
  welcome2,
  welcome3,
  welcome4,
  welcome5,
];
