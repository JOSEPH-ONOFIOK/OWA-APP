export function formatNaira(amount: number): string {
  const hasFraction = amount % 1 !== 0
  return `₦${amount.toLocaleString('en-NG', {
    minimumFractionDigits: hasFraction ? 2 : 0,
    maximumFractionDigits: 2,
  })}`
}
