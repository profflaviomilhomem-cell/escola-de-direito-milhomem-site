/**
 * Destino interno depois do login/cadastro. Aceita só caminho deste site:
 * "//outro.com" e "/\outro.com" começam com "/" mas levam para fora.
 */
export function safeRedirect(
  from: string | undefined,
  fallback = "/aluno/dashboard",
): string {
  if (!from || !/^\/(?![/\\])/.test(from)) return fallback;
  // Tab e quebra de linha são ignorados pelo navegador: "/\t/x" vira "//x".
  return /[\u0000-\u001f]/.test(from) ? fallback : from;
}
