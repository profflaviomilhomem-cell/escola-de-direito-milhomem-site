/**
 * Como o curso é vendido.
 *
 * 29/12/2026 (decisão da Diana com o Flávio): o pagamento é pela STONE. A API
 * de venda online da Stone é a do Pagar.me — a mesma que o checkout deste site
 * já usa. O aluno compra aqui e assiste aqui, na área do aluno. Vence a decisão
 * de 03/12 (Eduzz), que nunca chegou a vender.
 *
 * Liga/desliga da venda: a variável `NEXT_PUBLIC_VENDAS_ABERTAS`.
 * - Diferente de "true": os botões levam para a lista de espera e os textos
 *   dizem "inscrições em breve".
 * - "true": os botões viram "Comprar agora" e levam para o checkout.
 * Só ligar DEPOIS das chaves `PAGARME_*` na Vercel, das aulas tocando e de uma
 * compra de teste completa. É variável de build: mudar exige reimplantar.
 */

export const VENDAS_ABERTAS = process.env.NEXT_PUBLIC_VENDAS_ABERTAS === "true";

export const CHECKOUT_PATH = "/checkout/prova-digital-no-processo-penal";

/** Oferta atual — tudo que a página promete sai daqui. */
export const OFERTA = {
  acessoMeses: 12,
  garantiaDias: 7,
  plataforma: "Stone",
  /**
   * Aulas anunciadas. O curso terá 15 (títulos já em
   * `data/curso-prova-digital-publico.ts`), mas só se anuncia o que o aluno
   * assiste no dia da compra. Ao subir para 15, medir de novo `cargaHoraria`
   * e `cargaHorariaIso` nos arquivos de vídeo.
   */
  aulas: 10,
  cargaHoraria: "2h47",
  cargaHorariaIso: "PT2H47M",
  /** Usado só quando o banco está fora do ar; o preço cobrado vem do banco. */
  precoCents: 29700,
} as const;

/**
 * Destino de um botão de compra. `source` identifica o botão (para saber qual
 * chamada converte).
 */
export function destinoCompra(source: string): string {
  return VENDAS_ABERTAS
    ? `${CHECKOUT_PATH}?source=${source}`
    : `/newsletter?source=${source}`;
}
