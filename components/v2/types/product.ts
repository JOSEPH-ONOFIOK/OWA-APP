export type UserRole = 'passenger' | 'operator' | 'admin' | null

export type MobileScreen =
  | 'splash'
  | 'passengerAuth'
  | 'passengerHome'
  | 'fundWallet'
  | 'buyTicket'
  | 'myTickets'
  | 'ticketDetail'
  | 'transactionHistory'
  | 'passengerProfile'
  | 'operatorLogin'
  | 'operatorDashboard'
  | 'operatorScan'
  | 'operatorMap'
  | 'operatorActivity'
  | 'operatorProfile'

export type AdminScreen =
  | 'adminLogin'
  | 'adminDashboard'
  | 'adminPassengers'
  | 'adminOperators'
  | 'adminRoutes'
  | 'adminTransactions'
  | 'adminDemand'
  | 'adminAnalytics'
  | 'adminReports'
  | 'adminSettings'

export type Screen = MobileScreen | AdminScreen
export type TicketStatus = 'Active' | 'Used' | 'Expired'

export interface TransportRoute {
  id: string
  origin: string
  destination: string
  duration: string
  fare: number
  frequency: string
  nextDeparture: string
  active: boolean
}

export interface PassengerTicket {
  id: string
  reference: string
  passengerName: string
  passengerId: string
  route: TransportRoute
  quantity: number
  total: number
  purchasedAt: string
  validUntil: string
  status: TicketStatus
  usedAt?: string
}

export type PassengerTransactionType = 'Wallet funding' | 'Ticket purchase'
export type PassengerTransactionStatus = 'Completed' | 'Pending' | 'Failed'

export interface PassengerTransaction {
  id: string
  reference: string
  title: string
  type: PassengerTransactionType
  amount: number
  date: string
  time: string
  status: PassengerTransactionStatus
}

export type ValidationResult =
  | 'Valid'
  | 'Already used'
  | 'Invalid'
  | 'Expired'
  | 'Network error'

export interface ValidationRecord {
  id: string
  ticketReference: string
  passenger: string
  route: string
  amount: number
  date: string
  time: string
  result: ValidationResult
}

export type DemandLevel = 'Low' | 'Moderate' | 'High' | 'Very high'

export interface DemandHotspot {
  id: string
  name: string
  level: DemandLevel
  estimatedWaiting: number
  recentActivity: string
  lastUpdated: string
  x: number
  y: number
}

export interface BusLocation {
  id: string
  label: string
  status: 'Available' | 'In service' | 'Location unavailable'
  lastUpdated: string
  x: number
  y: number
  source: string
}
