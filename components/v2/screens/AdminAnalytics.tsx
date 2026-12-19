"use client"

import React, { useState } from 'react'
import { BellIcon, DownloadIcon, FileTextIcon } from 'lucide-react'
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { AdminSidebar } from '../components/AdminSidebar'

interface AdminAnalyticsProps {
  onLogout: () => void
  onNavigate: (page: string) => void
}

const weekly = [
  { day: 'Mon', tickets: 1180, validated: 1092, revenue: 374000 },
  { day: 'Tue', tickets: 1320, validated: 1214, revenue: 426000 },
  { day: 'Wed', tickets: 1275, validated: 1191, revenue: 409000 },
  { day: 'Thu', tickets: 1510, validated: 1398, revenue: 492000 },
  { day: 'Fri', tickets: 1680, validated: 1544, revenue: 538000 },
  { day: 'Sat', tickets: 780, validated: 706, revenue: 249000 },
  { day: 'Sun', tickets: 410, validated: 362, revenue: 131000 },
]

const routes = [
  { route: 'Gate–Library', sales: 2640, validations: 2426 },
  { route: 'Hall–Science', sales: 2185, validations: 2021 },
  { route: 'Sports–Medical', sales: 1740, validations: 1594 },
  { route: 'Library–PG', sales: 1510, validations: 1466 },
]

const demandTrend = [
  { time: '6 AM', waiting: 18 },
  { time: '8 AM', waiting: 96 },
  { time: '10 AM', waiting: 54 },
  { time: '12 PM', waiting: 82 },
  { time: '2 PM', waiting: 67 },
  { time: '4 PM', waiting: 127 },
  { time: '6 PM', waiting: 73 },
]

export function AdminAnalytics({ onLogout, onNavigate }: AdminAnalyticsProps) {
  const [period, setPeriod] = useState('Last 7 days')
  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      <AdminSidebar activePage="analytics" onNavigate={onNavigate} onLogout={onLogout} />
      <div className="flex-1 ml-64 flex flex-col h-full overflow-hidden">
        <header className="h-16 bg-white border-b border-slate-200 px-8 flex items-center justify-between shrink-0">
          <div><h1 className="text-xl font-bold">Reports & analytics</h1><p className="text-sm text-slate-500">Ticket sales, validation and transportation demand</p></div>
          <div className="flex items-center gap-3"><select value={period} onChange={(event) => setPeriod(event.target.value)} className="px-3 py-2 rounded-lg border border-slate-200 bg-white text-sm font-semibold"><option>Last 7 days</option><option>Last 30 days</option><option>This semester</option></select><button className="px-4 py-2 rounded-lg border border-slate-200 text-sm font-semibold flex items-center gap-2"><DownloadIcon className="w-4 h-4" /> Export report</button><button aria-label="Notifications" className="p-2 text-slate-400"><BellIcon className="w-5 h-5" /></button><span className="w-8 h-8 rounded-full bg-blue-100 text-[#0066FF] flex items-center justify-center text-sm font-bold">AO</span></div>
        </header>
        <main className="flex-1 overflow-y-auto p-8 space-y-6">
          <div className="grid grid-cols-4 gap-4">
            <Metric label="Tickets sold" value="8,155" detail="+8.2% vs previous period" />
            <Metric label="Validation rate" value="91.8%" detail="7,484 successfully used" />
            <Metric label="Ticket revenue" value="₦2.62M" detail="Confirmed wallet payments" />
            <Metric label="Failed validations" value="96" detail="1.2% of scan attempts" warning />
          </div>
          <div className="grid grid-cols-2 gap-6">
            <ChartCard title="Ticket sales and validations" subtitle="Daily confirmed totals"><ResponsiveContainer width="100%" height="100%"><AreaChart data={weekly}><defs><linearGradient id="ticketArea" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#0066FF" stopOpacity={0.18} /><stop offset="95%" stopColor="#0066FF" stopOpacity={0} /></linearGradient></defs><CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" /><XAxis dataKey="day" axisLine={false} tickLine={false} /><YAxis axisLine={false} tickLine={false} /><Tooltip /><Area type="monotone" dataKey="tickets" stroke="#0066FF" strokeWidth={2} fill="url(#ticketArea)" /><Line type="monotone" dataKey="validated" stroke="#16A34A" strokeWidth={2} dot={false} /></AreaChart></ResponsiveContainer></ChartCard>
            <ChartCard title="Route performance" subtitle="Sales compared with successful validations"><ResponsiveContainer width="100%" height="100%"><BarChart data={routes}><CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" /><XAxis dataKey="route" axisLine={false} tickLine={false} tick={{ fontSize: 11 }} /><YAxis axisLine={false} tickLine={false} /><Tooltip /><Bar dataKey="sales" fill="#93C5FD" radius={[4, 4, 0, 0]} /><Bar dataKey="validations" fill="#0066FF" radius={[4, 4, 0, 0]} /></BarChart></ResponsiveContainer></ChartCard>
            <ChartCard title="Campus demand trend" subtitle="Estimated people physically waiting across monitored locations"><ResponsiveContainer width="100%" height="100%"><LineChart data={demandTrend}><CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" /><XAxis dataKey="time" axisLine={false} tickLine={false} /><YAxis axisLine={false} tickLine={false} /><Tooltip /><Line type="monotone" dataKey="waiting" stroke="#F97316" strokeWidth={2} dot={{ fill: '#F97316' }} /></LineChart></ResponsiveContainer></ChartCard>
            <section className="bg-white rounded-xl border border-slate-200 p-6"><div className="flex items-center gap-3"><span className="w-10 h-10 rounded-xl bg-blue-50 text-[#0066FF] flex items-center justify-center"><FileTextIcon className="w-5 h-5" /></span><div><h2 className="font-bold">Operational summary</h2><p className="text-sm text-slate-500">Generated from demonstration data</p></div></div><dl className="mt-6 divide-y divide-slate-100"><Summary label="Busiest route" value="Main Gate → Central Library" /><Summary label="Peak demand time" value="4:00 PM" /><Summary label="Highest-demand stop" value="Main Gate Terminal" /><Summary label="Most active terminal" value="Main Gate · 2,401 validations" /><Summary label="Duplicate attempts blocked" value="38" /></dl><button onClick={() => onNavigate('demand')} className="w-full mt-5 py-3 rounded-lg bg-blue-50 text-[#0066FF] text-sm font-bold">Open campus demand monitor</button></section>
          </div>
        </main>
      </div>
    </div>
  )
}

function Metric({ label, value, detail, warning = false }: { label: string; value: string; detail: string; warning?: boolean }) { return <div className="bg-white rounded-xl border border-slate-200 p-5"><p className="text-sm text-slate-500">{label}</p><p className={`text-2xl font-black mt-2 ${warning ? 'text-red-600' : 'text-slate-950'}`}>{value}</p><p className="text-xs text-slate-500 mt-2">{detail}</p></div> }
function ChartCard({ title, subtitle, children }: { title: string; subtitle: string; children: React.ReactNode }) { return <section className="bg-white rounded-xl border border-slate-200 p-6"><h2 className="font-bold">{title}</h2><p className="text-sm text-slate-500 mt-1 mb-5">{subtitle}</p><div className="h-72">{children}</div></section> }
function Summary({ label, value }: { label: string; value: string }) { return <div className="py-3 flex items-center justify-between gap-4 text-sm"><dt className="text-slate-500">{label}</dt><dd className="font-semibold text-right">{value}</dd></div> }
