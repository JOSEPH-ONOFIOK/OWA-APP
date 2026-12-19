export function formatCurrency(amount: number): string {
  return `₦${Math.abs(amount).toLocaleString('en-NG')}`
}

export function makeTicketReference(): string {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  let value = ''
  for (let index = 0; index < 6; index++) {
    value += alphabet[Math.floor(Math.random() * alphabet.length)]
  }
  return `OWA-TKT-${value}`
}

export function makeTransactionReference(prefix: 'PAY' | 'FND'): string {
  return `OWA-${prefix}-${Date.now().toString().slice(-6)}`
}
