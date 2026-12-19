import {
  BusLocation,
  DemandHotspot,
  PassengerTicket,
  PassengerTransaction,
  TransportRoute,
  ValidationRecord,
} from '../types/product'

export const transportRoutes: TransportRoute[] = [
  { id: 'main-library', origin: 'Main Gate', destination: 'Central Library', duration: '12 min', fare: 300, frequency: 'Every 10 min', nextDeparture: '8:40 AM', active: true },
  { id: 'hall-science', origin: 'New Hall', destination: 'Science Complex', duration: '18 min', fare: 400, frequency: 'Every 15 min', nextDeparture: '8:45 AM', active: true },
  { id: 'sports-medical', origin: 'Sports Centre', destination: 'Medical Centre', duration: '9 min', fare: 250, frequency: 'Every 20 min', nextDeparture: '8:55 AM', active: true },
  { id: 'library-pg', origin: 'Central Library', destination: 'Postgraduate Hostel', duration: '15 min', fare: 350, frequency: 'Every 15 min', nextDeparture: '9:00 AM', active: true },
]

export const initialTickets: PassengerTicket[] = [
  { id: 'active-1', reference: 'OWA-TKT-8F42A1', passengerName: 'Adaeze Okonkwo', passengerId: 'STU-2024-0847', route: transportRoutes[0], quantity: 1, total: 300, purchasedAt: 'Today, 8:12 AM', validUntil: 'Today, 11:59 PM', status: 'Active' },
  { id: 'used-1', reference: 'OWA-TKT-61BD92', passengerName: 'Adaeze Okonkwo', passengerId: 'STU-2024-0847', route: transportRoutes[1], quantity: 1, total: 400, purchasedAt: 'Yesterday, 2:05 PM', validUntil: 'Yesterday, 11:59 PM', status: 'Used', usedAt: 'Yesterday, 2:31 PM' },
  { id: 'expired-1', reference: 'OWA-TKT-09CE77', passengerName: 'Adaeze Okonkwo', passengerId: 'STU-2024-0847', route: transportRoutes[2], quantity: 1, total: 250, purchasedAt: '12 Nov, 10:18 AM', validUntil: '12 Nov, 11:59 PM', status: 'Expired' },
]

export const initialPassengerTransactions: PassengerTransaction[] = [
  { id: 'ptx-1', reference: 'OWA-PAY-982341', title: 'Main Gate → Central Library', type: 'Ticket purchase', amount: -300, date: 'Today', time: '8:12 AM', status: 'Completed' },
  { id: 'ptx-2', reference: 'OWA-FND-982214', title: 'Wallet funded with card •••• 5523', type: 'Wallet funding', amount: 5000, date: 'Yesterday', time: '5:42 PM', status: 'Completed' },
  { id: 'ptx-3', reference: 'OWA-PAY-981970', title: 'New Hall → Science Complex', type: 'Ticket purchase', amount: -400, date: 'Yesterday', time: '2:05 PM', status: 'Completed' },
  { id: 'ptx-4', reference: 'OWA-FND-981742', title: 'Wallet funding attempt', type: 'Wallet funding', amount: 3000, date: 'This week', time: '11:20 AM', status: 'Failed' },
]

export const initialValidationRecords: ValidationRecord[] = [
  { id: 'val-1', ticketReference: 'OWA-TKT-61BD92', passenger: 'Adaeze Okonkwo', route: 'New Hall → Science Complex', amount: 400, date: 'Today', time: '8:24 AM', result: 'Valid' },
  { id: 'val-2', ticketReference: 'OWA-TKT-3A45F0', passenger: 'Samuel Adeyemi', route: 'Main Gate → Central Library', amount: 300, date: 'Today', time: '8:16 AM', result: 'Valid' },
  { id: 'val-3', ticketReference: 'OWA-TKT-90DA11', passenger: '—', route: 'Could not verify', amount: 0, date: 'Today', time: '8:02 AM', result: 'Invalid' },
]

export const demandHotspots: DemandHotspot[] = [
  { id: 'main-gate', name: 'Main Gate Terminal', level: 'Very high', estimatedWaiting: 64, recentActivity: '+18 estimated in 10 min', lastUpdated: '1 min ago', x: 18, y: 72 },
  { id: 'library', name: 'Central Library Stop', level: 'High', estimatedWaiting: 38, recentActivity: '+9 estimated in 10 min', lastUpdated: '2 min ago', x: 53, y: 38 },
  { id: 'new-hall', name: 'New Hall Terminal', level: 'Moderate', estimatedWaiting: 19, recentActivity: 'Stable in last 10 min', lastUpdated: '3 min ago', x: 76, y: 69 },
  { id: 'medical', name: 'Medical Centre Stop', level: 'Low', estimatedWaiting: 6, recentActivity: '−2 estimated in 10 min', lastUpdated: '4 min ago', x: 72, y: 22 },
]

export const busLocations: BusLocation[] = [
  { id: 'bus-014', label: 'BUS-014', status: 'Available', lastUpdated: '45 sec ago', x: 35, y: 61, source: 'Approved bus GPS device' },
  { id: 'bus-027', label: 'BUS-027', status: 'In service', lastUpdated: '2 min ago', x: 61, y: 50, source: 'Approved bus GPS device' },
  { id: 'bus-031', label: 'BUS-031', status: 'Location unavailable', lastUpdated: '18 min ago', x: 85, y: 39, source: 'Bus GPS signal unavailable' },
]
