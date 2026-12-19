export type BadgeTone =
  | 'success'
  | 'warning'
  | 'danger'
  | 'info'
  | 'neutral'

export type ReportType = 'Bug' | 'Complaint' | 'Dispute' | 'Suggestion'
export type ReportStatus = 'Open' | 'In Progress' | 'Resolved'
export type ReportPriority = 'High' | 'Medium' | 'Low'

export interface ReportNote {
  id: string
  author: string
  role: 'Admin' | 'Reporter'
  text: string
  time: string
}

export interface AdminReport {
  id: string
  subject: string
  description: string
  type: ReportType
  status: ReportStatus
  priority: ReportPriority
  date: string
  reporter: {
    name: string
    role: 'Passenger' | 'Operator'
    contact: string
  }
  relatedTransaction?: string
  notes: ReportNote[]
}
