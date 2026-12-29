import { OFERTA } from "@/config/vendas";
import { pagarmeRequest } from "@/lib/pagarme/client";
import { isPagarmeConfigured } from "@/lib/pagarme/config";
import type { PagarmeCharge } from "@/lib/pagarme/types";

/**
 * Reembolso (estorno) de uma cobrança no Pagar.me v5.
 *
 * Na API v5 o estorno é `DELETE /charges/:id`; com `amount` no corpo faz
 * estorno PARCIAL (em centavos), sem `amount` estorna o valor integral.
 *
 * GATED: sem `PAGARME_SECRET_KEY` a função lança erro de configuração — o
 * caller (rota admin) deve checar `isPagarmeConfigured()` antes e responder
 * 503 amigável. Nunca executa nada em ambiente sem chave.
 */
export async function refundPagarmeCharge(
  chargeId: string,
  amountCents?: number,
): Promise<PagarmeCharge> {
  if (!chargeId.trim()) {
    throw new Error("chargeId ausente para estorno.");
  }
  if (
    amountCents != null &&
    (!Number.isInteger(amountCents) || amountCents <= 0)
  ) {
    throw new Error("amountCents de estorno inválido.");
  }

  return pagarmeRequest<PagarmeCharge>(`/charges/${chargeId}`, {
    method: "DELETE",
    ...(amountCents != null
      ? { body: JSON.stringify({ amount: amountCents }) }
      : {}),
  });
}

export { isPagarmeConfigured };

/**
 * Valor reembolsável segundo a Política de Reembolso (/reembolso):
 *  - até `OFERTA.garantiaDias` (7): 100%, incondicional;
 *  - depois: 0 (caso a caso, fora do automático).
 * Até 29/12/2026 a regra aqui era a antiga (15 dias + faixas até 90), que
 * contradizia a política publicada em 03/12.
 *
 * Puro e determinístico — testável sem rede. Retorna centavos (arredonda).
 */
export function refundableAmountCents(input: {
  amountCents: number;
  daysSincePurchase: number;
}): number {
  const { amountCents, daysSincePurchase } = input;
  if (amountCents <= 0) return 0;

  return daysSincePurchase <= OFERTA.garantiaDias ? amountCents : 0;
}
