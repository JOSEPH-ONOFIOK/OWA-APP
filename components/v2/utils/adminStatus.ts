import { BadgeTone } from '../types/admin'

export function toneForStatus(status: string): BadgeTone {
  switch (status) {
    case 'Completed':
    case 'Resolved':
    case 'Active':
      return 'success'
    case 'Pending':
    case 'Open':
      return 'warning'
    case 'Failed':
    case 'Suspended':
      return 'danger'
    case 'In Progress':
      return 'info'
    default:
      return 'neutral'
  }
}

export function initialsFor(name: string): string {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase()
}
