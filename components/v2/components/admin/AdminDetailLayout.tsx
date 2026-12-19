"use client"

import React from 'react'
import { motion } from 'framer-motion'
import { ArrowLeftIcon, BellIcon, ChevronRightIcon } from 'lucide-react'
import { AdminSidebar } from '../AdminSidebar'

interface AdminDetailLayoutProps {
  activePage: string
  parentLabel: string
  crumb: string
  eyebrow: string
  title: string
  badges: React.ReactNode
  actions?: React.ReactNode
  aside: React.ReactNode
  children: React.ReactNode
  onBack: () => void
  onNavigate: (page: string) => void
  onLogout: () => void
}

export function AdminDetailLayout({
  activePage,
  parentLabel,
  crumb,
  eyebrow,
  title,
  badges,
  actions,
  aside,
  children,
  onBack,
  onNavigate,
  onLogout,
}: AdminDetailLayoutProps) {
  return (
    <div className="flex h-screen bg-gray-50 font-sans overflow-hidden">
      <AdminSidebar
        activePage={activePage}
        onNavigate={onNavigate}
        onLogout={onLogout}
      />

      <div className="flex-1 ml-64 flex flex-col h-full overflow-hidden">
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-8 shrink-0">
          <nav aria-label="Breadcrumb">
            <ol className="flex items-center gap-2 text-sm">
              <li>
                <button
                  onClick={onBack}
                  className="font-medium text-gray-500 hover:text-[#0066FF] transition-colors focus:outline-none focus-visible:text-[#0066FF] focus-visible:underline"
                >
                  {parentLabel}
                </button>
              </li>
              <li aria-hidden="true">
                <ChevronRightIcon className="w-4 h-4 text-gray-300" />
              </li>
              <li
                aria-current="page"
                className="font-semibold text-gray-900 font-mono"
              >
                {crumb}
              </li>
            </ol>
          </nav>
          <div className="flex items-center gap-4">
            <button
              aria-label="Notifications"
              className="relative p-2 text-gray-400 hover:text-[#0066FF] transition-colors rounded-full hover:bg-blue-50"
            >
              <BellIcon className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
            </button>
            <button
              onClick={() => onNavigate('settings')}
              aria-label="Admin profile"
              className="w-8 h-8 rounded-full bg-blue-100 hover:bg-blue-200 flex items-center justify-center text-[#0066FF] font-bold text-sm transition-colors"
            >
              AO
            </button>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto">
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
            className="max-w-6xl mx-auto px-8 py-8"
          >
            <button
              onClick={onBack}
              className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors mb-6 rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0066FF]"
            >
              <ArrowLeftIcon className="w-4 h-4" />
              Back to {parentLabel}
            </button>

            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 pb-8 mb-8 border-b border-gray-200">
              <div className="min-w-0">
                <p className="text-sm text-gray-500">{eyebrow}</p>
                <h1 className="text-2xl font-bold text-gray-900 mt-1">{title}</h1>
                <div className="flex flex-wrap items-center gap-2 mt-3">
                  {badges}
                </div>
              </div>
              {actions && (
                <div className="flex items-center gap-3 shrink-0">{actions}</div>
              )}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
              <div className="lg:col-span-2 space-y-6">{children}</div>
              <aside className="space-y-6">{aside}</aside>
            </div>
          </motion.div>
        </main>
      </div>
    </div>
  )
}
