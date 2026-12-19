"use client"

import React, { useState } from 'react'
import { ArrowLeftIcon, BusFrontIcon, LockKeyholeIcon, MailIcon, UserIcon } from 'lucide-react'

interface PassengerAuthProps {
  onBack: () => void
  onComplete: () => void
}

type AuthMode = 'login' | 'create'

export function PassengerAuth({ onBack, onComplete }: PassengerAuthProps) {
  const [mode, setMode] = useState<AuthMode>('login')

  return (
    <div className="min-h-full bg-slate-50 flex flex-col">
      <header className="px-5 pt-10">
        <button onClick={onBack} aria-label="Go back" className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0066FF]">
          <ArrowLeftIcon className="w-5 h-5" />
        </button>
      </header>
      <main className="flex-1 px-6 pt-8 pb-10">
        <div className="w-12 h-12 rounded-2xl bg-[#0066FF] text-white flex items-center justify-center">
          <BusFrontIcon className="w-6 h-6" />
        </div>
        <h1 className="text-3xl font-black tracking-tight mt-6">{mode === 'login' ? 'Welcome back' : 'Create passenger account'}</h1>
        <p className="text-slate-500 mt-2 leading-relaxed">{mode === 'login' ? 'Sign in to buy tickets and manage your OWA wallet.' : 'Set up your account to start travelling across campus.'}</p>

        <div role="tablist" aria-label="Authentication type" className="grid grid-cols-2 gap-1 p-1 bg-slate-200/70 rounded-xl mt-8">
          <button role="tab" aria-selected={mode === 'login'} onClick={() => setMode('login')} className={`py-2.5 rounded-lg text-sm font-bold transition-colors ${mode === 'login' ? 'bg-white text-slate-950 shadow-xs' : 'text-slate-500'}`}>Sign in</button>
          <button role="tab" aria-selected={mode === 'create'} onClick={() => setMode('create')} className={`py-2.5 rounded-lg text-sm font-bold transition-colors ${mode === 'create' ? 'bg-white text-slate-950 shadow-xs' : 'text-slate-500'}`}>Create account</button>
        </div>

        <form onSubmit={(event) => { event.preventDefault(); onComplete() }} className="space-y-4 mt-6">
          {mode === 'create' && <Field label="Full name" type="text" defaultValue="Adaeze Okonkwo" icon={<UserIcon className="w-5 h-5" />} />}
          <Field label="Email or student ID" type="text" defaultValue="STU-2024-0847" icon={<MailIcon className="w-5 h-5" />} />
          <Field label="Password" type="password" defaultValue="campuspass" icon={<LockKeyholeIcon className="w-5 h-5" />} />
          {mode === 'login' && <div className="flex justify-end"><button type="button" className="text-sm font-semibold text-[#0066FF]">Forgot password?</button></div>}
          <button type="submit" className="w-full py-4 rounded-xl bg-[#0066FF] text-white font-bold hover:bg-[#0057D9] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0066FF] focus-visible:ring-offset-2">{mode === 'login' ? 'Sign in' : 'Create account'}</button>
        </form>
        <p className="text-xs text-slate-400 text-center mt-6">Prototype credentials are pre-filled for demonstration.</p>
      </main>
    </div>
  )
}

function Field({ label, type, defaultValue, icon }: { label: string; type: string; defaultValue: string; icon: React.ReactNode }) {
  const id = label.toLowerCase().replace(/\s+/g, '-')
  return <div><label htmlFor={id} className="block text-sm font-semibold text-slate-700 mb-2">{label}</label><div className="relative"><span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">{icon}</span><input id={id} type={type} defaultValue={defaultValue} required className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0066FF] focus:border-[#0066FF]" /></div></div>
}
