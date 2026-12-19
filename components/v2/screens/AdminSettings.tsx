"use client"

import React, { useState } from 'react'
import { BellIcon, BellRingIcon, CheckCircleIcon, SaveIcon, ServerIcon, SettingsIcon, ShieldIcon, TicketIcon } from 'lucide-react'
import { AdminSidebar } from '../components/AdminSidebar'

interface AdminSettingsProps {
  onLogout: () => void
  onNavigate: (page: string) => void
}

export function AdminSettings({ onLogout, onNavigate }: AdminSettingsProps) {
  const [saved, setSaved] = useState(false)
  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      <AdminSidebar activePage="settings" onNavigate={onNavigate} onLogout={onLogout} />
      <div className="flex-1 ml-64 flex flex-col h-full overflow-hidden">
        <header className="h-16 bg-white border-b border-slate-200 px-8 flex items-center justify-between shrink-0">
          <div><h1 className="text-xl font-bold">System settings</h1><p className="text-sm text-slate-500">Configure OWA ticketing and operational policies</p></div>
          <div className="flex items-center gap-4"><button aria-label="Notifications" className="relative p-2 text-slate-400 rounded-full"><BellIcon className="w-5 h-5" /><span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white" /></button><span className="w-8 h-8 rounded-full bg-blue-100 text-[#0066FF] flex items-center justify-center text-sm font-bold">AO</span></div>
        </header>
        <main className="flex-1 overflow-y-auto p-8">
          <div className="max-w-5xl mx-auto space-y-6">
            <section className="bg-white rounded-xl border border-slate-200 overflow-hidden">
              <SectionHeader icon={<SettingsIcon className="w-5 h-5" />} title="Platform identity" description="General passenger and operator app settings" />
              <div className="p-6 grid grid-cols-2 gap-6"><Field label="App name" defaultValue="OWA Campus Transport" /><Field label="Support email" type="email" defaultValue="support@owa.edu" /><Field label="Campus time zone" defaultValue="Africa/Lagos (WAT)" /><Field label="Default ticket validity" defaultValue="Until 11:59 PM on purchase day" /></div>
            </section>

            <section className="bg-white rounded-xl border border-slate-200 overflow-hidden">
              <SectionHeader icon={<TicketIcon className="w-5 h-5" />} title="Ticketing rules" description="Policies visually represented in this prototype" />
              <div className="p-6 grid grid-cols-2 gap-6"><Field label="Maximum tickets per purchase" type="number" defaultValue="4" /><Field label="Validation mode" defaultValue="Online backend confirmation required" /><Toggle label="Block duplicate validation" description="Only one successful validation is permitted per unique ticket." defaultChecked /><Toggle label="Allow unverified offline boarding" description="Keep disabled unless a secure offline verification design is approved." /></div>
            </section>

            <div className="grid grid-cols-2 gap-6">
              <section className="bg-white rounded-xl border border-slate-200 overflow-hidden"><SectionHeader icon={<BellRingIcon className="w-5 h-5" />} title="Notifications" description="System-wide operational alerts" /><div className="p-6 space-y-5"><Toggle label="Validation incident alerts" description="Notify admins about duplicate and failed scan patterns." defaultChecked /><Toggle label="Demand threshold alerts" description="Alert when a location reaches very high estimated demand." defaultChecked /></div></section>
              <section className="bg-white rounded-xl border border-slate-200 overflow-hidden"><SectionHeader icon={<ShieldIcon className="w-5 h-5" />} title="Security" description="Administrative access controls" /><div className="p-6 space-y-5"><Toggle label="Require two-factor authentication" description="Applies to all administrator accounts." defaultChecked /><Field label="Admin session timeout (minutes)" type="number" defaultValue="30" /></div></section>
            </div>

            <section className="bg-white rounded-xl border border-slate-200 overflow-hidden"><SectionHeader icon={<ServerIcon className="w-5 h-5" />} title="System operations" description="Integration and maintenance controls" /><div className="p-6 grid grid-cols-2 gap-6"><Toggle label="Maintenance mode" description="Temporarily pause ticket purchasing while preserving account access." /><Field label="API rate limit (requests/minute)" type="number" defaultValue="1000" /><Field label="Bus GPS freshness threshold" defaultValue="5 minutes" /><Field label="Demand data retention" defaultValue="Aggregated · 30 days" /></div></section>

            <div className="flex items-center justify-end gap-4 pt-2"><span aria-live="polite" className={`text-sm font-semibold text-green-700 flex items-center gap-2 ${saved ? 'opacity-100' : 'opacity-0'}`}><CheckCircleIcon className="w-4 h-4" /> Settings saved</span><button onClick={() => { setSaved(true); window.setTimeout(() => setSaved(false), 2200) }} className="flex items-center gap-2 px-6 py-3 bg-[#0066FF] text-white rounded-xl font-bold hover:bg-[#0057D9] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0066FF] focus-visible:ring-offset-2"><SaveIcon className="w-5 h-5" /> Save changes</button></div>
          </div>
        </main>
      </div>
    </div>
  )
}

function SectionHeader({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) { return <div className="p-6 border-b border-slate-200 flex items-center gap-3"><span className="w-10 h-10 rounded-xl bg-blue-50 text-[#0066FF] flex items-center justify-center">{icon}</span><div><h2 className="font-bold">{title}</h2><p className="text-sm text-slate-500 mt-0.5">{description}</p></div></div> }
function Field({ label, type = 'text', defaultValue }: { label: string; type?: string; defaultValue: string }) { const id = label.toLowerCase().replace(/[^a-z0-9]+/g, '-'); return <div><label htmlFor={id} className="block text-sm font-semibold text-slate-700 mb-2">{label}</label><input id={id} type={type} defaultValue={defaultValue} className="w-full px-4 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#0066FF] focus:border-[#0066FF]" /></div> }
function Toggle({ label, description, defaultChecked = false }: { label: string; description: string; defaultChecked?: boolean }) { return <label className="flex items-center justify-between gap-5 cursor-pointer"><span><span className="block text-sm font-semibold text-slate-900">{label}</span><span className="block text-xs text-slate-500 mt-1 leading-relaxed">{description}</span></span><span className="relative inline-flex shrink-0"><input type="checkbox" defaultChecked={defaultChecked} className="sr-only peer" /><span className="w-11 h-6 rounded-full bg-slate-200 peer-focus-visible:ring-2 peer-focus-visible:ring-[#0066FF] peer-focus-visible:ring-offset-2 peer-checked:bg-[#0066FF] after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:w-5 after:h-5 after:rounded-full after:bg-white after:shadow-xs after:transition-transform peer-checked:after:translate-x-full" /></span></label> }
