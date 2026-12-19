"use client"

import React from 'react'
import { ArrowLeftIcon, BusFrontIcon, LockKeyholeIcon, MailIcon, ShieldCheckIcon } from 'lucide-react'

interface AdminLoginProps {
  onBack: () => void
  onComplete: () => void
}

export function AdminLogin({ onBack, onComplete }: AdminLoginProps) {
  return (
    <div className="min-h-full bg-slate-50 flex flex-col">
      <header className="px-5 pt-10">
        <button onClick={onBack} aria-label="Go back" className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0066FF]"><ArrowLeftIcon className="w-5 h-5" /></button>
      </header>
      <main className="flex-1 px-6 pt-10 pb-10 flex flex-col justify-center">
        <div className="flex items-center gap-3"><span className="w-12 h-12 rounded-2xl bg-[#0066FF] text-white flex items-center justify-center"><BusFrontIcon className="w-6 h-6" /></span><div><p className="font-black text-xl">OWA Admin</p><p className="text-xs text-slate-500">Transportation management</p></div></div>
        <h1 className="text-3xl font-black tracking-tight mt-10">Administrator sign in</h1>
        <p className="text-slate-500 mt-2 leading-relaxed">Access system-wide passenger, operator, route and ticket management.</p>
        <form onSubmit={(event) => { event.preventDefault(); onComplete() }} className="space-y-4 mt-8">
          <Field label="Work email" type="email" defaultValue="admin@owa.edu" icon={<MailIcon className="w-5 h-5" />} />
          <Field label="Password" type="password" defaultValue="adminpass" icon={<LockKeyholeIcon className="w-5 h-5" />} />
          <button type="submit" className="w-full py-4 rounded-xl bg-[#0066FF] text-white font-bold hover:bg-[#0057D9] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0066FF] focus-visible:ring-offset-2">Sign in securely</button>
        </form>
        <div className="mt-6 flex gap-3 p-4 rounded-xl bg-blue-50 border border-blue-100"><ShieldCheckIcon className="w-5 h-5 text-[#0066FF] shrink-0" /><p className="text-xs text-blue-900 leading-relaxed">Administrative access is role-controlled and activity is recorded for audit purposes.</p></div>
        <p className="text-xs text-slate-400 text-center mt-6">Prototype credentials are pre-filled for demonstration.</p>
      </main>
    </div>
  )
}

function Field({ label, type, defaultValue, icon }: { label: string; type: string; defaultValue: string; icon: React.ReactNode }) {
  const id = label.toLowerCase().replace(/\s+/g, '-')
  return <div><label htmlFor={id} className="block text-sm font-semibold text-slate-700 mb-2">{label}</label><div className="relative"><span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">{icon}</span><input id={id} type={type} defaultValue={defaultValue} required className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0066FF] focus:border-[#0066FF]" /></div></div>
}
