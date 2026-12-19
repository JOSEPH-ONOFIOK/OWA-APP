"use client"

import React from 'react'
import { ArrowLeftIcon, BellIcon } from 'lucide-react'

interface MobileHeaderProps {
  title: string
  subtitle?: string
  onBack?: () => void
  showNotification?: boolean
}

export function MobileHeader({ title, subtitle, onBack, showNotification = false }: MobileHeaderProps) {
  return (
    <header className="sticky top-0 z-30 flex items-center gap-3 px-5 pt-10 pb-4 bg-white/95 backdrop-blur-md border-b border-slate-100">
      {onBack && (
        <button onClick={onBack} aria-label="Go back" className="w-10 h-10 -ml-2 rounded-full flex items-center justify-center text-slate-600 hover:bg-slate-100 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0066FF]">
          <ArrowLeftIcon className="w-5 h-5" />
        </button>
      )}
      <div className="flex-1 min-w-0">
        <h1 className="text-xl font-bold text-slate-950 truncate">{title}</h1>
        {subtitle && <p className="text-xs text-slate-500 mt-0.5 truncate">{subtitle}</p>}
      </div>
      {showNotification && (
        <button aria-label="Notifications" className="relative w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-50 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0066FF]">
          <BellIcon className="w-5 h-5" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 border-2 border-white rounded-full" />
        </button>
      )}
    </header>
  )
}
