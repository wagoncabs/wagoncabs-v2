export function formatRupees(amount: number): string {
  return `Rs. ${amount.toLocaleString('en-US')}`;
}
