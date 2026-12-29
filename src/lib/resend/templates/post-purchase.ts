/**
 * Sequência pós-compra — guia 6.13. Acionada quando o pedido vira PAID.
 * 3 e-mails em 7 dias (dias 0/2/6).
 * 29/12/2026: reescrita para o curso gravado (saíram turma, vagas, encontros
 * ao vivo, data de setembro e garantia de 15 dias — nada disso é oferecido).
 */

import { OFERTA } from "@/config/vendas";

import { composeEmail, emailRoutes } from "./layout";
import type { SequenceEmailInput, SequenceTemplate } from "./types";

// P1 · dia 0 — Compra confirmada, acesso liberado.
const post1: SequenceTemplate = (input: SequenceEmailInput) => {
  const r = emailRoutes(input.ctx.baseUrl);
  return composeEmail({
    input,
    subject: "Compra confirmada — seu acesso está liberado",
    eyebrow: "Compra confirmada",
    title:
      'Você está <em style="color:#f1bb41;font-style:italic;">dentro</em>.',
    titleText: "Você está dentro.",
    paragraphs: [
      "Sua compra do curso Prova Digital no Processo Penal está confirmada. Seja muito bem-vindo.",
      `O acesso já está liberado, por ${OFERTA.acessoMeses} meses. Entre na área do aluno com o e-mail e a senha que você criou na compra.`,
      "Guarde este e-mail. Qualquer problema de acesso, é só responder.",
    ],
    ctas: [{ label: "Entrar na área do aluno", href: r.alunoDashboard }],
  });
};

// P2 · dia 2 — Como estudar.
const post2: SequenceTemplate = (input: SequenceEmailInput) => {
  const r = emailRoutes(input.ctx.baseUrl);
  return composeEmail({
    input,
    subject: "Como aproveitar melhor as aulas",
    eyebrow: "Primeiros passos",
    title:
      'Siga as aulas <em style="color:#f1bb41;font-style:italic;">na ordem</em>.',
    titleText: "Siga as aulas na ordem.",
    paragraphs: [
      "As aulas foram montadas em sequência: os conceitos das primeiras são os critérios que o STJ aplica nos casos das últimas. Por isso vale seguir a ordem.",
      "Cada aula tem os slides para baixar na seção Materiais. Tudo funciona no computador e no navegador do celular.",
    ],
    ctas: [{ label: "Continuar o curso", href: r.alunoDashboard }],
  });
};

// P3 · dia 6 — Dúvidas e certificado.
const post3: SequenceTemplate = (input: SequenceEmailInput) => {
  const r = emailRoutes(input.ctx.baseUrl);
  return composeEmail({
    input,
    subject: "Dúvidas, fórum e certificado",
    eyebrow: "Seguindo em frente",
    title:
      'Ficou alguma <em style="color:#f1bb41;font-style:italic;">dúvida</em>?',
    titleText: "Ficou alguma dúvida?",
    paragraphs: [
      "Cada aula tem um espaço de fórum, onde você pode registrar dúvidas e ler as de outros alunos.",
      "Ao concluir todas as aulas, o certificado de conclusão fica disponível na área do aluno, com código de verificação.",
    ],
    ctas: [{ label: "Ir para o fórum", href: r.alunoForum }],
  });
};

/** Passos da sequência POST_PURCHASE, em ordem (dias 0/2/6). */
export const POST_PURCHASE_TEMPLATES: SequenceTemplate[] = [
  post1,
  post2,
  post3,
];
