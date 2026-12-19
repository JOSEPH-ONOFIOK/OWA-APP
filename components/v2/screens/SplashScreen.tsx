"use client"

import React from 'react'
import { motion } from 'framer-motion'
import { BusFrontIcon, UserRoundIcon, ScanLineIcon, ShieldCheckIcon, ArrowRightIcon } from 'lucide-react'
import { UserRole } from '../types/product'

interface SplashScreenProps {
  onSelectRole: (role: Exclude<UserRole, null>) => void
}

const roles = [
  { id: 'passenger' as const, title: 'Passenger', description: 'Fund your wallet and buy campus tickets', icon: <UserRoundIcon className="w-6 h-6" /> },
  { id: 'operator' as const, title: 'Terminal Operator', description: 'Validate tickets and monitor demand', icon: <ScanLineIcon className="w-6 h-6" /> },
  { id: 'admin' as const, title: 'Administrator', description: 'Manage the OWA transport network', icon: <ShieldCheckIcon className="w-6 h-6" /> },
]

export function SplashScreen({ onSelectRole }: SplashScreenProps) {
  return (
    <div className="min-h-full bg-white text-slate-950 flex flex-col">
      <main className="flex-1 px-6 pt-16 pb-8">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.28, ease: [0.23, 1, 0.32, 1] }}>
          <div className="w-14 h-14 rounded-2xl bg-[#0066FF] flex items-center justify-center text-white shadow-lg shadow-blue-600/20">
            <BusFrontIcon className="w-7 h-7" />
          </div>
          <p className="mt-8 text-sm font-semibold text-[#0066FF]">OWA campus transport</p>
          <h1 className="mt-2 text-4xl font-black tracking-tight leading-[1.08]">One campus.<br />Every journey.</h1>
          <p className="mt-4 text-slate-500 leading-relaxed max-w-sm">Wallet-based e-tickets, reliable boarding validation and smarter campus transport operations.</p>
        </motion.div>

        <section aria-labelledby="choose-role" className="mt-10">
          <h2 id="choose-role" className="text-sm font-semibold text-slate-700 mb-3">Continue as</h2>
          <div className="space-y-3">
            {roles.map((role, index) => (
              <motion.button key={role.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.24, delay: 0.05 + index * 0.04 }} onClick={() => onSelectRole(role.id)} className="w-full flex items-center gap-4 p-4 rounded-2xl border border-slate-200 bg-white text-left hover:border-blue-200 hover:bg-blue-50/40 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0066FF]">
                <span className="w-11 h-11 rounded-xl bg-blue-50 text-[#0066FF] flex items-center justify-center shrink-0">{role.icon}</span>
                <span className="flex-1 min-w-0">
                  <span className="block text-base font-bold text-slate-950">{role.title}</span>
                  <span className="block text-sm text-slate-500 mt-0.5">{role.description}</span>
                </span>
                <ArrowRightIcon className="w-5 h-5 text-slate-300 shrink-0" />
              </motion.button>
            ))}
          </div>
        </section>
      </main>
      <footer className="px-6 pb-8 text-xs text-slate-400">Demo prototype · Sample data only</footer>
    </div>
  )
}
