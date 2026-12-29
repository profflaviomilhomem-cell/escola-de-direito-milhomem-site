import { safeRedirect } from "@/lib/auth/safe-redirect";

describe("safeRedirect", () => {
  it("mantém caminho interno", () => {
    expect(safeRedirect("/checkout/curso?source=home")).toBe(
      "/checkout/curso?source=home",
    );
  });
  it.each([
    undefined,
    "",
    "https://fora.com",
    "//fora.com",
    "/\\fora.com",
    "/\t/fora.com",
  ])("recusa %p", (from) => {
    expect(safeRedirect(from)).toBe("/aluno/dashboard");
  });
});
