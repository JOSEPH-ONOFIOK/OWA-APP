"use client"

import React from 'react'
import { HomeIcon, WalletIcon, TicketIcon, Clock3Icon, UserIcon } from 'lucide-react'

export type PassengerTab = 'home' | 'wallet' | 'tickets' | 'activity' | 'profile'

interface StudentBottomNavProps {
  activeTab: PassengerTab
  onNavigate: (tab: PassengerTab) => void
}

const items: Array<{ id: PassengerTab; label: string; icon: React.ReactNode }> = [
  { id: 'home', label: 'Home', icon: <HomeIcon className="w-5 h-5" /> },
  { id: 'wallet', label: 'Wallet', icon: <WalletIcon className="w-5 h-5" /> },
  { id: 'tickets', label: 'Tickets', icon: <TicketIcon className="w-5 h-5" /> },
  { id: 'activity', label: 'Activity', icon: <Clock3Icon className="w-5 h-5" /> },
  { id: 'profile', label: 'Profile', icon: <UserIcon className="w-5 h-5" /> },
]

export function StudentBottomNav({ activeTab, onNavigate }: StudentBottomNavProps) {
  return (
    <nav aria-label="Passenger navigation" className="fixed bottom-0 left-1/2 -translate-x-1/2 z-40 w-full max-w-md bg-white/95 backdrop-blur-md border-t border-slate-200 px-3 pt-2 pb-4">
      <div className="flex items-center justify-between">
        {items.map((item) => {
          const active = activeTab === item.id
          return (
            <button key={item.id} onClick={() => onNavigate(item.id)} aria-current={active ? 'page' : undefined} className={`min-w-0 flex-1 flex flex-col items-center gap-1 px-1 py-1.5 rounded-lg transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0066FF] ${active ? 'text-[#0066FF]' : 'text-slate-400 hover:text-slate-700'}`}>
              {item.icon}
              <span className="text-[10px] font-semibold whitespace-nowrap">{item.label}</span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}
