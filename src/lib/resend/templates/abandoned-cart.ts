/**
 * Sequência de carrinho abandonado — guia 6.13.
 * 3 e-mails em 48h (+1h / +12h / +36h). Sem pressão artificial.
 * 29/12/2026: reescrita para o curso gravado (saíram turma, vagas, encontros
 * ao vivo, data de setembro e garantia de 15 dias — nada disso é oferecido).
 */

import { OFERTA } from "@/config/vendas";

import { composeEmail, emailRoutes } from "./layout";
import type { SequenceEmailInput, SequenceTemplate } from "./types";

// A1 · +1h — Lembrete gentil.
const cart1: SequenceTemplate = (input: SequenceEmailInput) => {
  const r = emailRoutes(input.ctx.baseUrl);
  return composeEmail({
    input,
    subject: "Sua inscrição ficou pela metade",
    eyebrow: "Inscrição pendente",
    title:
      'Você chegou quase <em style="color:#f1bb41;font-style:italic;">lá</em>.',
    titleText: "Você chegou quase lá.",
    paragraphs: [
      "Você começou a inscrição no curso Prova Digital no Processo Penal, mas não concluiu. Acontece — às vezes é só o momento que não ajudou.",
      "A inscrição só se conclui com o pagamento. Retomar leva menos de um minuto.",
      "Se ficou alguma dúvida antes de finalizar, responda este e-mail.",
    ],
    ctas: [{ label: "Concluir minha inscrição", href: r.checkout }],
  });
};

// A2 · +12h — Objeção + garantia.
const cart2: SequenceTemplate = (input: SequenceEmailInput) => {
  const r = emailRoutes(input.ctx.baseUrl);
  return composeEmail({
    input,
    subject: "A dúvida que costuma travar — e a garantia que resolve",
    eyebrow: "Sobre a decisão",
    title:
      'E se não for <em style="color:#f1bb41;font-style:italic;">para mim</em>?',
    titleText: "E se não for para mim?",
    paragraphs: [
      "Quando alguém hesita na hora de concluir, quase sempre é a mesma pergunta: e se não for para mim? É uma dúvida legítima.",
      `Por isso o curso tem garantia de ${OFERTA.garantiaDias} dias. Você entra, assiste às aulas e baixa os slides — e, se concluir que não é o caminho certo agora, pede o reembolso integral, conforme a política publicada em /reembolso.`,
    ],
    ctas: [
      { label: "Retomar a inscrição", href: r.checkout },
      { label: "Ler a garantia", href: r.reembolso },
    ],
  });
};

// A3 · +36h — Último lembrete, sem pressão.
const cart3: SequenceTemplate = (input: SequenceEmailInput) => {
  const r = emailRoutes(input.ctx.baseUrl);
  return composeEmail({
    input,
    subject: "Último lembrete sobre a sua inscrição",
    eyebrow: "Última lembrança",
    title:
      'Se fizer sentido, o caminho está <em style="color:#f1bb41;font-style:italic;">aberto</em>.',
    titleText: "Se fizer sentido, o caminho está aberto.",
    paragraphs: [
      "Este é o último lembrete sobre a inscrição que você começou. Não quero insistir além da conta.",
      "Se fizer sentido para o seu momento, é só concluir pelo link abaixo. Se não for agora, sem problema.",
    ],
    ctas: [{ label: "Concluir minha inscrição", href: r.checkout }],
  });
};

/** Passos da sequência ABANDONED_CART, em ordem (+1h / +12h / +36h). */
export const ABANDONED_CART_TEMPLATES: SequenceTemplate[] = [
  cart1,
  cart2,
  cart3,
];
