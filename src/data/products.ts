export const products = {
  backpack: { name: 'Sauce Labs Backpack', price: 29.99 },
  bikeLight: { name: 'Sauce Labs Bike Light', price: 9.99 },
  onesie: { name: 'Sauce Labs Onesie', price: 7.99 },
} as const;

export const TAX_RATE = 0.08;

/** Rounds to cents, so 3.1984 becomes 3.2. */
export const toCents = (amount: number): number => Math.round(amount * 100) / 100;

/** Reads the amount from text such as "Item total: $39.98". */
export function parsePrice(text: string): number {
  const match = text.match(/\$(\d+(?:\.\d+)?)/);
  if (!match) throw new Error(`No price found in "${text}"`);
  return Number(match[1]);
}
