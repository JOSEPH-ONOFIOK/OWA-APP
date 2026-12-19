"use client"

import React, { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import {
  ActivityIcon,
  AlertTriangleIcon,
  BellIcon,
  CheckCircleIcon,
  ChevronRightIcon,
  ClockIcon,
  MessageSquareIcon,
  SearchIcon,
} from 'lucide-react'
import { AdminSidebar } from '../components/AdminSidebar'
import { PriorityLabel } from '../components/admin/PriorityLabel'
import { StatusBadge } from '../components/admin/StatusBadge'
import { adminReports } from '../data/adminReports'
import { AdminReport, ReportPriority, ReportStatus } from '../types/admin'
import { toneForStatus } from '../utils/adminStatus'
import { AdminReportDetail } from './AdminReportDetail'

interface AdminReportsProps {
  onLogout: () => void
  onNavigate: (page: string) => void
}

type StatusFilter = 'All' | ReportStatus
type PriorityFilter = 'All' | ReportPriority
const statusFilters: StatusFilter[] = ['All', 'Open', 'In Progress', 'Resolved']

export function AdminReports({ onLogout, onNavigate }: AdminReportsProps) {
  const [reports, setReports] = useState<AdminReport[]>(adminReports)
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState<StatusFilter>('All')
  const [priority, setPriority] = useState<PriorityFilter>('All')
  const [selectedId, setSelectedId] = useState<string | null>(
    null,
  )

  const visible = useMemo(() => {
    const query = search.trim().toLowerCase()
    return reports.filter((report) => {
      if (status !== 'All' && report.status !== status) return false
      if (priority !== 'All' && report.priority !== priority) return false
      return !query || `${report.id} ${report.subject} ${report.reporter.name}`.toLowerCase().includes(query)
    })
  }, [reports, search, status, priority])

  const selected = reports.find((report) => report.id === selectedId)
  const count = (value: StatusFilter) => value === 'All' ? reports.length : reports.filter((report) => report.status === value).length

  if (selected) {
    return <AdminReportDetail report={selected} onBack={() => setSelectedId(null)} onUpdateStatus={(id, nextStatus) => setReports((items) => items.map((item) => item.id === id ? { ...item, status: nextStatus } : item))} onAddNote={(id, text) => setReports((items) => items.map((item) => item.id === id ? { ...item, notes: [...item.notes, { id: `note-${Date.now()}`, author: 'Admin Officer', role: 'Admin', text, time: 'Just now' }] } : item))} onNavigate={onNavigate} onLogout={onLogout} />
  }

  const stats = [
    { label: 'Open issues', value: count('Open'), icon: <AlertTriangleIcon className="w-5 h-5" />, style: 'bg-amber-50 text-amber-700' },
    { label: 'In progress', value: count('In Progress'), icon: <ActivityIcon className="w-5 h-5" />, style: 'bg-blue-50 text-[#0066FF]' },
    { label: 'Resolved this week', value: count('Resolved'), icon: <CheckCircleIcon className="w-5 h-5" />, style: 'bg-green-50 text-green-600' },
    { label: 'Average resolution', value: '4.2 hrs', icon: <ClockIcon className="w-5 h-5" />, style: 'bg-slate-100 text-slate-700' },
  ]

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      <AdminSidebar activePage="reports" onNavigate={onNavigate} onLogout={onLogout} />
      <div className="flex-1 ml-64 flex flex-col h-full overflow-hidden">
        <header className="h-16 bg-white border-b border-slate-200 px-8 flex items-center justify-between shrink-0">
          <div><h1 className="text-xl font-bold">Reports & issues</h1><p className="text-sm text-slate-500">Review passenger and operator support cases</p></div>
          <div className="flex items-center gap-4"><button aria-label="Notifications" className="relative p-2 text-slate-400 rounded-full hover:bg-blue-50 hover:text-[#0066FF] transition-colors"><BellIcon className="w-5 h-5" /><span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white" /></button><button onClick={() => onNavigate('settings')} aria-label="Admin profile" className="w-8 h-8 rounded-full bg-blue-100 text-[#0066FF] font-bold text-sm">AO</button></div>
        </header>
        <main className="flex-1 overflow-y-auto p-8 space-y-6">
          <div className="grid grid-cols-4 gap-4">
            {stats.map((item, index) => <motion.div key={item.label} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.22, delay: index * 0.03 }} className="bg-white rounded-xl border border-slate-200 p-5 flex items-center gap-4"><span className={`w-11 h-11 rounded-xl flex items-center justify-center ${item.style}`}>{item.icon}</span><div><p className="text-sm text-slate-500">{item.label}</p><p className="text-2xl font-black mt-1">{item.value}</p></div></motion.div>)}
          </div>

          <section className="bg-white rounded-xl border border-slate-200 overflow-hidden">
            <div className="px-6 pt-5 border-b border-slate-200">
              <div className="flex items-center justify-between gap-4 pb-4">
                <div className="relative w-80"><SearchIcon className="w-5 h-5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" /><input type="search" aria-label="Search reports" placeholder="Search issue, reporter or ID" value={search} onChange={(event) => setSearch(event.target.value)} className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#0066FF]" /></div>
                <label className="flex items-center gap-2 text-sm text-slate-500">Priority<select value={priority} onChange={(event) => setPriority(event.target.value as PriorityFilter)} className="px-3 py-2.5 border border-slate-200 rounded-lg bg-white text-sm font-semibold text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#0066FF]"><option>All</option><option>High</option><option>Medium</option><option>Low</option></select></label>
              </div>
              <div role="tablist" aria-label="Filter issues by status" className="flex gap-6 -mb-px">
                {statusFilters.map((item) => <button key={item} role="tab" aria-selected={status === item} onClick={() => setStatus(item)} className={`pb-3 text-sm font-semibold border-b-2 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0066FF] ${status === item ? 'border-[#0066FF] text-[#0066FF]' : 'border-transparent text-slate-500 hover:text-slate-800'}`}>{item}<span className="ml-1.5 text-xs opacity-70">{count(item)}</span></button>)}
              </div>
            </div>

            {visible.length === 0 ? (
              <div className="py-16 text-center"><CheckCircleIcon className="w-10 h-10 text-slate-300 mx-auto" /><p className="font-semibold mt-4">No issues match these filters</p><button onClick={() => { setSearch(''); setStatus('All'); setPriority('All') }} className="text-sm font-semibold text-[#0066FF] mt-3">Reset filters</button></div>
            ) : (
              <div className="overflow-x-auto"><table className="w-full text-left text-sm"><thead className="bg-slate-50 text-slate-500"><tr><th className="px-6 py-3.5">Issue</th><th className="px-6 py-3.5">Reporter</th><th className="px-6 py-3.5">Type</th><th className="px-6 py-3.5">Priority</th><th className="px-6 py-3.5">Status</th><th className="px-4 py-3.5"><span className="sr-only">Open</span></th></tr></thead><tbody className="divide-y divide-slate-100">{visible.map((report) => <tr key={report.id} tabIndex={0} onClick={() => setSelectedId(report.id)} onKeyDown={(event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); setSelectedId(report.id) } }} className="group cursor-pointer hover:bg-slate-50 focus:outline-none focus-visible:bg-blue-50"><td className="px-6 py-4 max-w-sm"><p className="font-semibold truncate">{report.subject}</p><p className="text-xs text-slate-500 mt-1 flex items-center gap-2"><span className="font-mono">{report.id}</span><span>·</span>{report.date}{report.notes.length > 0 && <><span>·</span><span className="inline-flex items-center gap-1"><MessageSquareIcon className="w-3 h-3" />{report.notes.length}</span></>}</p></td><td className="px-6 py-4"><p>{report.reporter.name}</p><p className="text-xs text-slate-500 mt-1">{report.reporter.role}</p></td><td className="px-6 py-4"><StatusBadge tone="neutral">{report.type}</StatusBadge></td><td className="px-6 py-4"><PriorityLabel priority={report.priority} /></td><td className="px-6 py-4"><StatusBadge tone={toneForStatus(report.status)} dot>{report.status}</StatusBadge></td><td className="px-4 py-4"><ChevronRightIcon className="w-4 h-4 text-slate-300 group-hover:text-[#0066FF] transition-colors" /></td></tr>)}</tbody></table></div>
            )}
          </section>
        </main>
      </div>
    </div>
  )
}
