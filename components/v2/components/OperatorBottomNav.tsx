"use client"

import React from 'react'
import { LayoutDashboardIcon, ScanLineIcon, MapIcon, ListChecksIcon, UserIcon } from 'lucide-react'

export type OperatorTab = 'dashboard' | 'scan' | 'map' | 'activity' | 'profile'

interface OperatorBottomNavProps {
  activeTab: OperatorTab
  onNavigate: (tab: OperatorTab) => void
}

const items: Array<{ id: OperatorTab; label: string; icon: React.ReactNode; prominent?: boolean }> = [
  { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboardIcon className="w-5 h-5" /> },
  { id: 'map', label: 'Live Map', icon: <MapIcon className="w-5 h-5" /> },
  { id: 'scan', label: 'Scan', icon: <ScanLineIcon className="w-6 h-6" />, prominent: true },
  { id: 'activity', label: 'Activity', icon: <ListChecksIcon className="w-5 h-5" /> },
  { id: 'profile', label: 'Profile', icon: <UserIcon className="w-5 h-5" /> },
]

export function OperatorBottomNav({ activeTab, onNavigate }: OperatorBottomNavProps) {
  return (
    <nav aria-label="Operator navigation" className="fixed bottom-0 left-1/2 -translate-x-1/2 z-40 w-full max-w-md bg-white/95 backdrop-blur-md border-t border-slate-200 px-3 pt-2 pb-4">
      <div className="flex items-end justify-between">
        {items.map((item) => {
          const active = activeTab === item.id
          return (
            <button key={item.id} onClick={() => onNavigate(item.id)} aria-current={active ? 'page' : undefined} className={`min-w-0 flex-1 flex flex-col items-center gap-1 rounded-xl transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0066FF] ${item.prominent ? '-mt-7 text-white' : `px-1 py-1.5 ${active ? 'text-[#0066FF]' : 'text-slate-400 hover:text-slate-700'}`}`}>
              {item.prominent ? <span className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg border-4 border-white ${active ? 'bg-[#0057D9]' : 'bg-[#0066FF]'}`}>{item.icon}</span> : item.icon}
              <span className={`text-[10px] font-semibold whitespace-nowrap ${item.prominent ? 'text-[#0066FF]' : ''}`}>{item.label}</span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}
