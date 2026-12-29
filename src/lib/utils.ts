
const inrFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
});

export function formatAmount(amountInPaise: number): string {
  return inrFormatter.format(amountInPaise / 100);
}

export function rupeesToPaise(input: string | number): number {
  const value = typeof input === "string" ? Number(input) : input;
  if (!Number.isFinite(value)) return 0;
  return Math.round(value * 100);
}