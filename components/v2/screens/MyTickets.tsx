"use client"

import React, { useState } from 'react'
import { TicketIcon, ChevronRightIcon, PlusIcon } from 'lucide-react'
import { StudentBottomNav, PassengerTab } from '../components/StudentBottomNav'
import { MobileHeader } from '../components/MobileHeader'
import { MobileScreen, PassengerTicket, TicketStatus } from '../types/product'
import { formatCurrency } from '../utils/productFormat'

interface MyTicketsProps {
  tickets: PassengerTicket[]
  onNavigate: (screen: MobileScreen) => void
  onOpenTicket: (id: string) => void
}

const tabs: TicketStatus[] = ['Active', 'Used', 'Expired']

export function MyTickets({ tickets, onNavigate, onOpenTicket }: MyTicketsProps) {
  const [status, setStatus] = useState<TicketStatus>(
    'Active',
  )
  const visible = tickets.filter((ticket) => ticket.status === status)
  const navigateTab = (tab: PassengerTab) => {
    if (tab === 'home') onNavigate('passengerHome')
    if (tab === 'wallet') onNavigate('fundWallet')
    if (tab === 'tickets') onNavigate('myTickets')
    if (tab === 'activity') onNavigate('transactionHistory')
    if (tab === 'profile') onNavigate('passengerProfile')
  }

  return <div className="min-h-full bg-slate-50 pb-28"><MobileHeader title="My tickets" subtitle="Your current and previous journeys" /><main><div role="tablist" aria-label="Ticket status" className="sticky top-[85px] z-20 px-5 py-3 bg-slate-50/95 backdrop-blur-md flex gap-2">{tabs.map((tab) => <button key={tab} role="tab" aria-selected={status === tab} onClick={() => setStatus(tab)} className={`flex-1 py-2 rounded-lg text-sm font-semibold transition-colors ${status === tab ? 'bg-slate-950 text-white' : 'bg-white border border-slate-200 text-slate-500'}`}>{tab}<span className="ml-1 text-xs opacity-70">{tickets.filter((item) => item.status === tab).length}</span></button>)}</div><div className="p-5 space-y-3">{visible.map((ticket) => <button key={ticket.id} onClick={() => onOpenTicket(ticket.id)} className="w-full bg-white border border-slate-200 rounded-2xl p-5 text-left hover:border-blue-200 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0066FF]"><div className="flex items-start gap-3"><span className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${ticket.status === 'Active' ? 'bg-green-50 text-green-600' : 'bg-slate-100 text-slate-500'}`}><TicketIcon className="w-5 h-5" /></span><span className="flex-1 min-w-0"><span className={`text-xs font-bold ${ticket.status === 'Active' ? 'text-green-700' : 'text-slate-500'}`}>{ticket.status.toUpperCase()}</span><span className="block font-bold mt-1">{ticket.route.origin} → {ticket.route.destination}</span><span className="block text-xs text-slate-500 mt-1">{ticket.reference} · {formatCurrency(ticket.total)}</span></span><ChevronRightIcon className="w-5 h-5 text-slate-300 mt-3" /></div></button>)}{visible.length === 0 && <div className="py-16 text-center"><span className="w-14 h-14 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto"><TicketIcon className="w-6 h-6" /></span><h2 className="font-bold mt-4">No {status.toLowerCase()} tickets</h2><p className="text-sm text-slate-500 mt-1">Tickets will appear here after purchase.</p></div>}{status === 'Active' && <button onClick={() => onNavigate('buyTicket')} className="w-full py-4 rounded-xl border border-blue-200 bg-blue-50 text-[#0066FF] font-bold flex items-center justify-center gap-2"><PlusIcon className="w-4 h-4" /> Buy another ticket</button>}</div></main><StudentBottomNav activeTab="tickets" onNavigate={navigateTab} /></div>
}
