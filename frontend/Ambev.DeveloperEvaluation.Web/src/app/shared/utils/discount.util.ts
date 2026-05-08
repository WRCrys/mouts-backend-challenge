export function calculateDiscount(quantity: number): number {
  if (quantity >= 10 && quantity <= 20) return 0.2;
  if (quantity >= 4) return 0.1;
  return 0;
}

export function calculateItemTotal(quantity: number, unitPrice: number): number {
  return quantity * unitPrice * (1 - calculateDiscount(quantity));
}

export function discountPercent(quantity: number): number {
  return calculateDiscount(quantity) * 100;
}
