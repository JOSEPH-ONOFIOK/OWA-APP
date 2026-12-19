"use client"

import React from 'react'
import { motion } from 'framer-motion'
import { BellIcon, PlusIcon, TicketIcon, ChevronRightIcon, MapPinIcon, MegaphoneIcon, WalletIcon } from 'lucide-react'
import { StudentBottomNav, PassengerTab } from '../components/StudentBottomNav'
import { PassengerTicket, PassengerTransaction, MobileScreen, TransportRoute } from '../types/product'
import { formatCurrency } from '../utils/productFormat'

interface StudentHomeProps {
  balance: number
  tickets: PassengerTicket[]
  transactions: PassengerTransaction[]
  routes: TransportRoute[]
  onNavigate: (screen: MobileScreen) => void
  onOpenTicket: (id: string) => void
}

export function StudentHome({ balance, tickets, transactions, routes, onNavigate, onOpenTicket }: StudentHomeProps) {
  const activeTicket = tickets.find((ticket) => ticket.status === 'Active')
  const navigateTab = (tab: PassengerTab) => {
    if (tab === 'home') onNavigate('passengerHome')
    if (tab === 'wallet') onNavigate('fundWallet')
    if (tab === 'tickets') onNavigate('myTickets')
    if (tab === 'activity') onNavigate('transactionHistory')
    if (tab === 'profile') onNavigate('passengerProfile')
  }

  return (
    <div className="min-h-full bg-slate-50 text-slate-950 pb-28">
      <header className="sticky top-0 z-30 px-5 pt-10 pb-4 bg-slate-50/95 backdrop-blur-md flex items-center justify-between">
        <button onClick={() => onNavigate('passengerProfile')} aria-label="Open passenger profile" className="flex items-center gap-3 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0066FF]">
          <span className="w-10 h-10 rounded-full bg-blue-100 text-[#0066FF] flex items-center justify-center font-bold">AO</span>
          <span className="text-left"><span className="block text-xs text-slate-500">Good morning</span><span className="block font-bold">Adaeze</span></span>
        </button>
        <button aria-label="Notifications" className="relative w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0066FF]"><BellIcon className="w-5 h-5" /><span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-red-500 border-2 border-white" /></button>
      </header>

      <main className="px-5 space-y-7">
        <motion.section initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }} className="bg-[#0066FF] rounded-3xl p-6 text-white shadow-lg shadow-blue-600/20">
          <div className="flex items-start justify-between">
            <div><p className="text-sm text-blue-100">Wallet balance</p><p className="text-3xl font-black mt-1 tabular-nums">{formatCurrency(balance)}</p></div>
            <WalletIcon className="w-6 h-6 text-blue-100" />
          </div>
          <div className="grid grid-cols-2 gap-3 mt-6">
            <button onClick={() => onNavigate('fundWallet')} className="py-3 rounded-xl bg-white text-[#0066FF] text-sm font-bold flex items-center justify-center gap-2 hover:bg-blue-50 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white"><PlusIcon className="w-4 h-4" /> Fund wallet</button>
            <button onClick={() => onNavigate('buyTicket')} className="py-3 rounded-xl bg-blue-800 text-white text-sm font-bold flex items-center justify-center gap-2 hover:bg-blue-900 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white"><TicketIcon className="w-4 h-4" /> Buy ticket</button>
          </div>
        </motion.section>

        {activeTicket && (
          <section aria-labelledby="active-ticket-heading">
            <div className="flex items-center justify-between mb-3"><h2 id="active-ticket-heading" className="font-bold">Ready to board</h2><button onClick={() => onNavigate('myTickets')} className="text-sm font-semibold text-[#0066FF]">My tickets</button></div>
            <button onClick={() => onOpenTicket(activeTicket.id)} className="w-full bg-white rounded-2xl border border-slate-200 p-4 text-left hover:border-blue-200 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0066FF]">
              <div className="flex items-center gap-3"><span className="w-11 h-11 rounded-xl bg-green-50 text-green-600 flex items-center justify-center"><TicketIcon className="w-5 h-5" /></span><span className="flex-1 min-w-0"><span className="block text-xs font-semibold text-green-700">ACTIVE TICKET</span><span className="block font-bold truncate mt-0.5">{activeTicket.route.origin} → {activeTicket.route.destination}</span><span className="block text-xs text-slate-500 mt-1">Valid until {activeTicket.validUntil}</span></span><ChevronRightIcon className="w-5 h-5 text-slate-300" /></div>
            </button>
          </section>
        )}

        <section aria-labelledby="routes-heading">
          <div className="flex items-center justify-between mb-3"><h2 id="routes-heading" className="font-bold">Available routes</h2><button onClick={() => onNavigate('buyTicket')} className="text-sm font-semibold text-[#0066FF]">View all</button></div>
          <div className="space-y-2">
            {routes.slice(0, 2).map((route) => (
              <button key={route.id} onClick={() => onNavigate('buyTicket')} className="w-full flex items-center gap-3 p-4 rounded-2xl bg-white border border-slate-200 text-left hover:border-blue-200 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0066FF]"><span className="w-10 h-10 rounded-xl bg-blue-50 text-[#0066FF] flex items-center justify-center"><MapPinIcon className="w-5 h-5" /></span><span className="flex-1"><span className="block text-sm font-bold">{route.origin} → {route.destination}</span><span className="block text-xs text-slate-500 mt-1">{route.duration} · {route.frequency}</span></span><span className="font-bold">{formatCurrency(route.fare)}</span></button>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-amber-200 bg-amber-50 p-4 flex gap-3"><MegaphoneIcon className="w-5 h-5 text-amber-700 shrink-0" /><div><h2 className="text-sm font-bold text-amber-900">Service announcement</h2><p className="text-sm text-amber-800 mt-1 leading-relaxed">Main Gate departures may take 5 minutes longer between 4–6 PM today.</p></div></section>

        <section aria-labelledby="recent-heading"><div className="flex items-center justify-between mb-3"><h2 id="recent-heading" className="font-bold">Recent activity</h2><button onClick={() => onNavigate('transactionHistory')} className="text-sm font-semibold text-[#0066FF]">See all</button></div><div className="bg-white rounded-2xl border border-slate-200 divide-y divide-slate-100">{transactions.slice(0, 3).map((item) => <div key={item.id} className="flex items-center gap-3 p-4"><span className={`w-9 h-9 rounded-full flex items-center justify-center ${item.type === 'Wallet funding' ? 'bg-blue-50 text-[#0066FF]' : 'bg-slate-100 text-slate-600'}`}>{item.type === 'Wallet funding' ? <WalletIcon className="w-4 h-4" /> : <TicketIcon className="w-4 h-4" />}</span><span className="flex-1 min-w-0"><span className="block text-sm font-semibold truncate">{item.title}</span><span className="block text-xs text-slate-500 mt-0.5">{item.time}</span></span><span className={`text-sm font-bold tabular-nums ${item.amount > 0 ? 'text-green-600' : 'text-slate-900'}`}>{item.amount > 0 ? '+' : '−'}{formatCurrency(item.amount)}</span></div>)}</div></section>
      </main>
      <StudentBottomNav activeTab="home" onNavigate={navigateTab} />
    </div>
  )
}
