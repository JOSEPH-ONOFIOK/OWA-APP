"use client"

import React, { useState } from 'react'
import { WalletIcon, TicketIcon, AlertCircleIcon } from 'lucide-react'
import { StudentBottomNav, PassengerTab } from '../components/StudentBottomNav'
import { MobileHeader } from '../components/MobileHeader'
import { MobileScreen, PassengerTransaction, PassengerTransactionType } from '../types/product'
import { formatCurrency } from '../utils/productFormat'

interface TransactionHistoryProps { transactions: PassengerTransaction[]; onNavigate: (screen: MobileScreen) => void }
type Filter = 'All' | PassengerTransactionType

export function TransactionHistory({ transactions, onNavigate }: TransactionHistoryProps) {
  const [filter, setFilter] = useState<Filter>('All')
  const visible = filter === 'All' ? transactions : transactions.filter((item) => item.type === filter)
  const navigateTab = (tab: PassengerTab) => { if (tab === 'home') onNavigate('passengerHome'); if (tab === 'wallet') onNavigate('fundWallet'); if (tab === 'tickets') onNavigate('myTickets'); if (tab === 'activity') onNavigate('transactionHistory'); if (tab === 'profile') onNavigate('passengerProfile') }
  return <div className="min-h-full bg-slate-50 pb-28"><MobileHeader title="Activity" subtitle="Wallet deposits and ticket purchases" /><main><div className="px-5 py-3 flex gap-2 overflow-x-auto hide-scrollbar">{(['All', 'Wallet funding', 'Ticket purchase'] as Filter[]).map((item) => <button key={item} onClick={() => setFilter(item)} className={`px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap ${filter === item ? 'bg-slate-950 text-white' : 'bg-white border border-slate-200 text-slate-600'}`}>{item}</button>)}</div><div className="p-5 space-y-3">{visible.map((item) => <article key={item.id} className="bg-white rounded-2xl border border-slate-200 p-4"><div className="flex items-start gap-3"><span className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${item.status === 'Failed' ? 'bg-red-50 text-red-600' : item.type === 'Wallet funding' ? 'bg-blue-50 text-[#0066FF]' : 'bg-slate-100 text-slate-600'}`}>{item.status === 'Failed' ? <AlertCircleIcon className="w-5 h-5" /> : item.type === 'Wallet funding' ? <WalletIcon className="w-5 h-5" /> : <TicketIcon className="w-5 h-5" />}</span><div className="flex-1 min-w-0"><h2 className="text-sm font-bold truncate">{item.title}</h2><p className="text-xs text-slate-500 mt-1">{item.date}, {item.time}</p><p className="text-[11px] text-slate-400 font-mono mt-1">{item.reference}</p></div><div className="text-right"><p className={`text-sm font-bold tabular-nums ${item.amount > 0 ? 'text-green-600' : 'text-slate-950'}`}>{item.amount > 0 ? '+' : '−'}{formatCurrency(item.amount)}</p><p className={`text-xs mt-1 ${item.status === 'Failed' ? 'text-red-600' : 'text-green-600'}`}>{item.status}</p></div></div></article>)}</div></main><StudentBottomNav activeTab="activity" onNavigate={navigateTab} /></div>
}
