export const VAT = 0.15;
export function addsVat(prices) {
  return prices(1 + VAT);
}
