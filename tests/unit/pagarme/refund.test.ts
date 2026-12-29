import {
  refundableAmountCents,
  refundPagarmeCharge,
} from "@/lib/pagarme/refund";

describe("pagarme/refund · refundableAmountCents", () => {
  it.each([
    [0, 29700],
    [7, 29700],
    [8, 0],
    [91, 0],
  ])("com %i dias devolve %i centavos", (daysSincePurchase, esperado) => {
    expect(
      refundableAmountCents({ amountCents: 29700, daysSincePurchase }),
    ).toBe(esperado);
  });

  it("pedido sem valor: zero", () => {
    expect(
      refundableAmountCents({ amountCents: 0, daysSincePurchase: 0 }),
    ).toBe(0);
  });
});

describe("pagarme/refund · refundPagarmeCharge (validação, sem rede)", () => {
  it("rejeita chargeId vazio", async () => {
    await expect(refundPagarmeCharge("")).rejects.toThrow(/chargeId/);
  });

  it("rejeita amountCents inválido", async () => {
    await expect(refundPagarmeCharge("ch_1", -5)).rejects.toThrow(
      /amountCents/,
    );
    await expect(refundPagarmeCharge("ch_1", 1.5)).rejects.toThrow(
      /amountCents/,
    );
  });

  it("sem PAGARME_SECRET_KEY, lança erro de configuração", async () => {
    const prev = process.env.PAGARME_SECRET_KEY;
    delete process.env.PAGARME_SECRET_KEY;
    await expect(refundPagarmeCharge("ch_1")).rejects.toThrow(
      /PAGARME_SECRET_KEY/,
    );
    if (prev !== undefined) process.env.PAGARME_SECRET_KEY = prev;
  });
});
