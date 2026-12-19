"use client"

import React from 'react'
import { UserIcon, CreditCardIcon, BellIcon, ShieldIcon, HelpCircleIcon, LogOutIcon, ChevronRightIcon } from 'lucide-react'
import { StudentBottomNav, PassengerTab } from '../components/StudentBottomNav'
import { MobileHeader } from '../components/MobileHeader'
import { MobileScreen } from '../types/product'

interface StudentProfileProps { onNavigate: (screen: MobileScreen) => void; onLogout: () => void }

const items = [
  { label: 'Personal information', icon: <UserIcon className="w-5 h-5" /> },
  { label: 'Payment methods', icon: <CreditCardIcon className="w-5 h-5" /> },
  { label: 'Security & PIN', icon: <ShieldIcon className="w-5 h-5" /> },
  { label: 'Notifications', icon: <BellIcon className="w-5 h-5" /> },
  { label: 'Help centre', icon: <HelpCircleIcon className="w-5 h-5" /> },
]

export function StudentProfile({ onNavigate, onLogout }: StudentProfileProps) {
  const navigateTab = (tab: PassengerTab) => { if (tab === 'home') onNavigate('passengerHome'); if (tab === 'wallet') onNavigate('fundWallet'); if (tab === 'tickets') onNavigate('myTickets'); if (tab === 'activity') onNavigate('transactionHistory'); if (tab === 'profile') onNavigate('passengerProfile') }
  return <div className="min-h-full bg-slate-50 pb-28"><MobileHeader title="Profile" /><main className="p-5 space-y-6"><section className="bg-white rounded-2xl border border-slate-200 p-5 flex items-center gap-4"><span className="w-16 h-16 rounded-full bg-blue-100 text-[#0066FF] flex items-center justify-center text-xl font-black">AO</span><div><h2 className="text-lg font-bold">Adaeze Okonkwo</h2><p className="text-sm text-slate-500 mt-0.5">STU-2024-0847</p><p className="text-xs text-[#0066FF] mt-1">Verified passenger</p></div></section><section className="bg-white rounded-2xl border border-slate-200 divide-y divide-slate-100">{items.map((item) => <button key={item.label} className="w-full flex items-center gap-3 p-4 text-left hover:bg-slate-50 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0066FF]"><span className="text-slate-500">{item.icon}</span><span className="flex-1 text-sm font-semibold">{item.label}</span><ChevronRightIcon className="w-4 h-4 text-slate-300" /></button>)}</section><button onClick={onLogout} className="w-full py-4 rounded-xl bg-red-50 text-red-700 font-bold flex items-center justify-center gap-2 hover:bg-red-100 transition-colors"><LogOutIcon className="w-5 h-5" /> Log out</button></main><StudentBottomNav activeTab="profile" onNavigate={navigateTab} /></div>
}
