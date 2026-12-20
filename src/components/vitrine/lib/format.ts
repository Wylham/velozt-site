/** Como o `formatBrl` do sistema (packages/contracts/src/money.ts): centavos inteiros em "R$ 1.947,20". */
export function formatBrl(cents: number): string {
  const sign = cents < 0 ? "−" : "";
  const digits = String(Math.abs(cents)).padStart(3, "0");
  const reais = digits.slice(0, -2).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return `${sign}R$ ${reais},${digits.slice(-2)}`;
}
