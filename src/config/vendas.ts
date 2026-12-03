/**
 * Como o curso é vendido (decisão da Diana em 03/12/2026, com a resposta do
 * Flávio de 25/11: "Vamos de Eduzz").
 *
 * - A Eduzz cobra (PIX, boleto, cartão) E entrega as aulas na área de membros
 *   dela. O site é a vitrine: o botão de compra leva para o checkout da Eduzz.
 * - O checkout próprio (Pagar.me) continua no código, mas desligado — sem
 *   `PAGARME_SECRET_KEY` ele responde "pagamento indisponível" e nenhum CTA da
 *   vitrine aponta para ele.
 *
 * Liga/desliga da venda: a variável `NEXT_PUBLIC_EDUZZ_CHECKOUT_URL`.
 * - Sem ela, os botões levam para a lista de espera e os textos dizem
 *   "inscrições em breve".
 * - Com ela (link do checkout do produto na Eduzz), os botões viram
 *   "Comprar agora" e os textos dizem "acesso imediato". Não precisa mexer em
 *   código para abrir a venda — só cadastrar a variável na Vercel e reimplantar.
 */

const url = process.env.NEXT_PUBLIC_EDUZZ_CHECKOUT_URL?.trim();

export const EDUZZ_CHECKOUT_URL: string | null =
  url && /^https:\/\//.test(url) ? url : null;

export const VENDAS_ABERTAS = EDUZZ_CHECKOUT_URL !== null;

/** Oferta atual — tudo que a página promete sai daqui. */
export const OFERTA = {
  acessoMeses: 12,
  garantiaDias: 7,
  plataforma: "Eduzz",
} as const;

/**
 * Destino de um botão de compra. `source` identifica o botão na lista de
 * espera (para saber qual chamada converte).
 */
export function destinoCompra(source: string): string {
  return EDUZZ_CHECKOUT_URL ?? `/newsletter?source=${source}`;
}
