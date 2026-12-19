"use client"

import React from 'react'
import {
  LayoutDashboardIcon,
  BarChart3Icon,
  UsersIcon,
  RouteIcon,
  TicketCheckIcon,
  MapIcon,
  AlertTriangleIcon,
  SettingsIcon,
  ShieldIcon,
  LogOutIcon,
  ScanLineIcon,
} from 'lucide-react'

interface AdminSidebarProps {
  activePage?: string
  onNavigate?: (page: string) => void
  onLogout: () => void
}

const groups = [
  {
    label: 'Overview',
    items: [
      { label: 'Dashboard', page: 'dashboard', icon: <LayoutDashboardIcon className="w-4 h-4" /> },
      { label: 'Reports & analytics', page: 'analytics', icon: <BarChart3Icon className="w-4 h-4" /> },
    ],
  },
  {
    label: 'People & service',
    items: [
      { label: 'Passengers', page: 'passengers', icon: <UsersIcon className="w-4 h-4" /> },
      { label: 'Operators', page: 'operators', icon: <ScanLineIcon className="w-4 h-4" /> },
      { label: 'Routes & fares', page: 'routes', icon: <RouteIcon className="w-4 h-4" /> },
    ],
  },
  {
    label: 'Operations',
    items: [
      { label: 'Tickets & transactions', page: 'transactions', icon: <TicketCheckIcon className="w-4 h-4" /> },
      { label: 'Campus demand', page: 'demand', icon: <MapIcon className="w-4 h-4" /> },
      { label: 'Issues', page: 'reports', icon: <AlertTriangleIcon className="w-4 h-4" /> },
    ],
  },
]

export function AdminSidebar({ activePage = 'dashboard', onNavigate, onLogout }: AdminSidebarProps) {
  return <aside className="w-64 bg-white border-r border-slate-200 h-screen flex flex-col fixed left-0 top-0 z-20"><div className="h-16 flex items-center px-6 border-b border-slate-100"><button onClick={() => onNavigate?.('dashboard')} className="flex items-center gap-2 text-[#0066FF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0066FF] rounded-lg"><span className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center"><ShieldIcon className="w-5 h-5" /></span><span className="font-black text-xl tracking-tight text-slate-950">OWA <span className="text-[#0066FF] text-sm">Admin</span></span></button></div><nav aria-label="Admin navigation" className="flex-1 overflow-y-auto py-4 px-3 space-y-6 hide-scrollbar">{groups.map((group) => <div key={group.label}><h2 className="px-3 text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">{group.label}</h2><div className="space-y-1">{group.items.map((item) => { const active = activePage === item.page; return <button key={item.page} onClick={() => onNavigate?.(item.page)} aria-current={active ? 'page' : undefined} className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm font-semibold rounded-lg transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0066FF] ${active ? 'bg-blue-50 text-[#0066FF]' : 'text-slate-600 hover:bg-slate-50'}`}>{item.icon}{item.label}</button> })}</div></div>)}</nav><div className="p-4 border-t border-slate-100"><button onClick={() => onNavigate?.('settings')} className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm font-semibold rounded-lg mb-3 ${activePage === 'settings' ? 'bg-blue-50 text-[#0066FF]' : 'text-slate-600 hover:bg-slate-50'}`}><SettingsIcon className="w-4 h-4" /> Settings</button><div className="flex items-center gap-3 px-2 mb-4"><span className="w-10 h-10 rounded-full bg-blue-100 text-[#0066FF] flex items-center justify-center font-bold">AO</span><div className="min-w-0"><p className="text-sm font-bold truncate">Admin Officer</p><p className="text-xs text-slate-500 truncate">Transport Department</p></div></div><button onClick={onLogout} className="w-full flex items-center justify-center gap-2 py-2.5 text-sm font-semibold text-red-700 bg-red-50 hover:bg-red-100 rounded-lg transition-colors"><LogOutIcon className="w-4 h-4" /> Log out</button></div></aside>
}
