/**
 * @jest-environment node
 */
import { POST } from "@/app/api/webhooks/pagarme/route";

jest.mock("@/lib/prisma", () => ({
  prisma: {
    order: { updateMany: jest.fn().mockResolvedValue({ count: 0 }) },
    pagarmeWebhookEvent: {
      create: jest.fn().mockResolvedValue({}),
      findUnique: jest.fn().mockResolvedValue(null),
    },
  },
}));
jest.mock("@/lib/orders/settle", () => ({
  ordersBecomingPaid: jest.fn().mockResolvedValue([]),
  settleOrdersPaid: jest.fn(),
}));

const basic = (par: string) => `Basic ${Buffer.from(par).toString("base64")}`;

async function status(headers: Record<string, string>) {
  const raw = Buffer.from(
    JSON.stringify({ id: "evt", type: "charge.paid", data: { id: "ch" } }),
  );
  const res = await POST({
    headers: { get: (k: string) => headers[k.toLowerCase()] ?? null },
    arrayBuffer: async () =>
      raw.buffer.slice(raw.byteOffset, raw.byteOffset + raw.byteLength),
  } as unknown as Parameters<typeof POST>[0]);
  return res.status;
}

const ANTES = process.env.PAGARME_WEBHOOK_SECRET;
beforeEach(() => {
  process.env.PAGARME_WEBHOOK_SECRET = "segredo:com-dois-pontos";
});
afterAll(() => {
  if (ANTES === undefined) delete process.env.PAGARME_WEBHOOK_SECRET;
  else process.env.PAGARME_WEBHOOK_SECRET = ANTES;
});

describe("webhook — autenticação", () => {
  it("aceita usuário e senha com a senha certa", async () => {
    expect(
      await status({ authorization: basic("escola:segredo:com-dois-pontos") }),
    ).toBe(200);
  });
  it.each([
    ["sem nada", {}],
    ["senha errada", { authorization: basic("escola:outra") }],
    ["sem senha", { authorization: basic("escola") }],
    [
      "assinatura errada não cai para a senha",
      {
        "x-hub-signature-256": "sha256=00",
        authorization: basic("escola:segredo:com-dois-pontos"),
      },
    ],
  ])("recusa: %s", async (_n, headers) => {
    expect(await status(headers as Record<string, string>)).toBe(401);
  });
});
