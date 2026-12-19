"use client"

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import {
  BellIcon,
  UsersIcon,
  ScanLineIcon,
  TicketIcon,
  CheckCircleIcon,
  BanknoteIcon,
  ArrowRightIcon,
  AlertTriangleIcon,
  MapPinIcon,
} from 'lucide-react'
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { AdminSidebar } from '../components/AdminSidebar'

interface AdminDashboardProps {
  onLogout: () => void
  onNavigate: (page: string) => void
}

const salesData = [
  { time: '6 AM', tickets: 48, validations: 31 },
  { time: '8 AM', tickets: 184, validations: 162 },
  { time: '10 AM', tickets: 126, validations: 119 },
  { time: '12 PM', tickets: 206, validations: 194 },
  { time: '2 PM', tickets: 172, validations: 160 },
  { time: '4 PM', tickets: 248, validations: 231 },
  { time: '6 PM', tickets: 138, validations: 127 },
]

const routeData = [
  { route: 'Gate–Library', tickets: 418 },
  { route: 'Hall–Science', tickets: 326 },
  { route: 'Sports–Medical', tickets: 241 },
  { route: 'Library–PG', tickets: 189 },
]

const activity = [
  { title: 'Ticket OWA-TKT-8F42A1 validated', meta: 'Main Gate Terminal · 1 min ago', tone: 'success' },
  { title: '₦5,000 wallet funding confirmed', meta: 'Adaeze Okonkwo · 3 min ago', tone: 'info' },
  { title: 'Operator OP-0061 assigned', meta: 'New Hall Terminal · 9 min ago', tone: 'info' },
  { title: 'Duplicate validation blocked', meta: 'OWA-TKT-773CA1 · 12 min ago', tone: 'warning' },
]

export function AdminDashboard({ onLogout, onNavigate }: AdminDashboardProps) {
  const [period, setPeriod] = useState<'today' | 'week' | 'month'>('today')
  const cards = [
    { label: 'Registered passengers', value: '4,520', detail: '+126 this month', icon: <UsersIcon className="w-5 h-5" />, tone: 'bg-blue-50 text-[#0066FF]', target: 'passengers' },
    { label: 'Active operators', value: '42', detail: '8 terminals staffed', icon: <ScanLineIcon className="w-5 h-5" />, tone: 'bg-indigo-50 text-indigo-600', target: 'operators' },
    { label: 'Tickets sold', value: '1,450', detail: 'Today', icon: <TicketIcon className="w-5 h-5" />, tone: 'bg-slate-100 text-slate-700', target: 'transactions' },
    { label: 'Tickets validated', value: '1,326', detail: '91.4% validation rate', icon: <CheckCircleIcon className="w-5 h-5" />, tone: 'bg-green-50 text-green-600', target: 'transactions' },
    { label: 'Ticket revenue', value: '₦483,500', detail: 'Confirmed wallet purchases', icon: <BanknoteIcon className="w-5 h-5" />, tone: 'bg-amber-50 text-amber-700', target: 'analytics' },
  ]

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      <AdminSidebar activePage="dashboard" onNavigate={onNavigate} onLogout={onLogout} />
      <div className="flex-1 ml-64 flex flex-col h-full overflow-hidden">
        <header className="h-16 bg-white border-b border-slate-200 px-8 flex items-center justify-between shrink-0">
          <div><h1 className="text-xl font-bold text-slate-950">System overview</h1><p className="text-sm text-slate-500">Campus ticketing and transport activity</p></div>
          <div className="flex items-center gap-4"><div className="flex bg-slate-100 rounded-lg p-1">{(['today', 'week', 'month'] as const).map((item) => <button key={item} onClick={() => setPeriod(item)} className={`px-3 py-1.5 rounded-md text-xs font-semibold capitalize transition-colors ${period === item ? 'bg-white text-slate-950 shadow-xs' : 'text-slate-500'}`}>{item}</button>)}</div><button aria-label="Notifications" className="relative p-2 text-slate-400 hover:text-[#0066FF] rounded-full hover:bg-blue-50 transition-colors"><BellIcon className="w-5 h-5" /><span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 border-2 border-white rounded-full" /></button><span className="w-8 h-8 rounded-full bg-blue-100 text-[#0066FF] flex items-center justify-center text-sm font-bold">AO</span></div>
        </header>
        <main className="flex-1 overflow-y-auto p-8 space-y-6">
          <div className="grid grid-cols-5 gap-4">{cards.map((card, index) => <motion.button key={card.label} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.22, delay: index * 0.03 }} onClick={() => onNavigate(card.target)} className="bg-white rounded-xl border border-slate-200 p-5 text-left hover:border-blue-200 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0066FF]"><span className={`w-10 h-10 rounded-xl flex items-center justify-center ${card.tone}`}>{card.icon}</span><p className="text-2xl font-black mt-5 tabular-nums">{card.value}</p><p className="text-sm font-semibold text-slate-700 mt-1">{card.label}</p><p className="text-xs text-slate-500 mt-1">{card.detail}</p></motion.button>)}</div>
          <div className="grid grid-cols-3 gap-6">
            <section className="col-span-2 bg-white rounded-xl border border-slate-200 p-6"><div className="flex items-center justify-between mb-6"><div><h2 className="font-bold">Ticket sales and validations</h2><p className="text-sm text-slate-500 mt-1">Confirmed activity by time of day</p></div><span className="text-xs text-slate-400">Demo data</span></div><div className="h-72"><ResponsiveContainer width="100%" height="100%"><AreaChart data={salesData}><defs><linearGradient id="salesFill" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#0066FF" stopOpacity={0.16} /><stop offset="95%" stopColor="#0066FF" stopOpacity={0} /></linearGradient></defs><CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" /><XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fill: '#64748B', fontSize: 12 }} /><YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748B', fontSize: 12 }} /><Tooltip /><Area type="monotone" dataKey="tickets" stroke="#0066FF" strokeWidth={2} fill="url(#salesFill)" /><Area type="monotone" dataKey="validations" stroke="#16A34A" strokeWidth={2} fill="transparent" /></AreaChart></ResponsiveContainer></div></section>
            <section className="bg-white rounded-xl border border-slate-200 p-6"><h2 className="font-bold">Route demand</h2><p className="text-sm text-slate-500 mt-1 mb-6">Tickets purchased by route</p><div className="h-72"><ResponsiveContainer width="100%" height="100%"><BarChart data={routeData} layout="vertical" margin={{ left: 8 }}><CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#E2E8F0" /><XAxis type="number" hide /><YAxis dataKey="route" type="category" axisLine={false} tickLine={false} width={92} tick={{ fill: '#475569', fontSize: 11 }} /><Tooltip /><Bar dataKey="tickets" fill="#0066FF" radius={[0, 4, 4, 0]} /></BarChart></ResponsiveContainer></div></section>
          </div>
          <div className="grid grid-cols-3 gap-6">
            <section className="col-span-2 bg-white rounded-xl border border-slate-200"><div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between"><h2 className="font-bold">Recent system activity</h2><button onClick={() => onNavigate('transactions')} className="text-sm font-semibold text-[#0066FF] flex items-center gap-1">View all <ArrowRightIcon className="w-4 h-4" /></button></div><div className="divide-y divide-slate-100">{activity.map((item) => <div key={item.title} className="px-6 py-4 flex gap-3"><span className={`w-2 h-2 rounded-full mt-1.5 ${item.tone === 'success' ? 'bg-green-500' : item.tone === 'warning' ? 'bg-amber-500' : 'bg-[#0066FF]'}`} /><div><p className="text-sm font-semibold">{item.title}</p><p className="text-xs text-slate-500 mt-1">{item.meta}</p></div></div>)}</div></section>
            <section className="bg-white rounded-xl border border-slate-200 p-6"><div className="flex items-center gap-2"><AlertTriangleIcon className="w-5 h-5 text-amber-600" /><h2 className="font-bold">Operational attention</h2></div><div className="mt-5 space-y-3"><button onClick={() => onNavigate('demand')} className="w-full p-4 rounded-lg bg-red-50 border border-red-100 text-left"><p className="text-sm font-bold text-red-800">Main Gate demand is very high</p><p className="text-xs text-red-700 mt-1">64 estimated passengers waiting · updated 1 min ago</p></button><button onClick={() => onNavigate('operators')} className="w-full p-4 rounded-lg bg-amber-50 border border-amber-100 text-left"><p className="text-sm font-bold text-amber-900">New Hall shift ends in 30 min</p><p className="text-xs text-amber-800 mt-1">Confirm the next operator assignment.</p></button></div><button onClick={() => onNavigate('demand')} className="w-full mt-4 py-2.5 rounded-lg border border-slate-200 text-sm font-semibold text-slate-700 flex items-center justify-center gap-2"><MapPinIcon className="w-4 h-4" /> Open demand monitor</button></section>
          </div>
        </main>
      </div>
    </div>
  )
}
