"use client"

import React, { useState } from 'react'
import {
  BellIcon,
  BusFrontIcon,
  Clock3Icon,
  MapPinIcon,
  RefreshCwIcon,
  UsersIcon,
} from 'lucide-react'
import { AdminSidebar } from '../components/AdminSidebar'
import { busLocations, demandHotspots } from '../data/product'
import { DemandHotspot } from '../types/product'

interface AdminDemandProps {
  onLogout: () => void
  onNavigate: (page: string) => void
}

export function AdminDemand({ onLogout, onNavigate }: AdminDemandProps) {
  const [selected, setSelected] = useState<DemandHotspot>(demandHotspots[0])
  const [showBuses, setShowBuses] = useState(true)

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      <AdminSidebar activePage="demand" onNavigate={onNavigate} onLogout={onLogout} />
      <div className="flex-1 ml-64 flex flex-col h-full overflow-hidden">
        <header className="h-16 bg-white border-b border-slate-200 px-8 flex items-center justify-between shrink-0">
          <div>
            <h1 className="text-xl font-bold">Campus demand monitoring</h1>
            <p className="text-sm text-slate-500">Aggregated passenger demand and supported bus GPS signals</p>
          </div>
          <div className="flex items-center gap-4">
            <button className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-slate-200 text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-colors">
              <RefreshCwIcon className="w-4 h-4" /> Refresh
            </button>
            <button aria-label="Notifications" className="p-2 text-slate-400"><BellIcon className="w-5 h-5" /></button>
            <span className="w-8 h-8 rounded-full bg-blue-100 text-[#0066FF] flex items-center justify-center text-sm font-bold">AO</span>
          </div>
        </header>

        <main className="flex-1 min-h-0 p-8">
          <div className="h-full grid grid-cols-[1fr_340px] gap-6">
            <section aria-label="Campus demand map" className="relative rounded-2xl border border-slate-200 overflow-hidden bg-[#E8EEF5] min-h-[620px]">
              <div className="absolute inset-0" style={{ backgroundImage: 'linear-gradient(#CBD5E1 1px, transparent 1px), linear-gradient(90deg, #CBD5E1 1px, transparent 1px)', backgroundSize: '64px 64px' }} />
              <div className="absolute left-[9%] top-[14%] w-[82%] h-[73%] rounded-[58px] border-[18px] border-white/80 rotate-[-7deg]" />
              <div className="absolute left-[29%] top-[16%] w-4 h-[68%] bg-white/90 rotate-[18deg]" />
              <div className="absolute left-[9%] top-[50%] w-[82%] h-4 bg-white/90 rotate-[-4deg]" />

              <div className="absolute top-5 left-5 right-5 z-10 flex items-start justify-between pointer-events-none">
                <div className="bg-white/95 backdrop-blur-sm rounded-xl border border-slate-200 shadow-xs px-4 py-3 pointer-events-auto">
                  <p className="text-xs font-bold text-slate-500">CURRENT CAMPUS ESTIMATE</p>
                  <div className="flex items-baseline gap-2 mt-1"><span className="text-3xl font-black">127</span><span className="text-sm text-slate-500">people waiting</span></div>
                  <p className="text-xs text-slate-400 mt-1">Updated 1 minute ago · demo data</p>
                </div>
                <button onClick={() => setShowBuses((value) => !value)} className={`px-4 py-2.5 rounded-lg text-sm font-bold pointer-events-auto shadow-xs ${showBuses ? 'bg-blue-50 text-[#0066FF] border border-blue-200' : 'bg-white text-slate-600 border border-slate-200'}`}>
                  {showBuses ? 'Bus GPS visible' : 'Bus GPS hidden'}
                </button>
              </div>

              {demandHotspots.map((hotspot) => (
                <button
                  key={hotspot.id}
                  onClick={() => setSelected(hotspot)}
                  aria-label={`${hotspot.name}, ${hotspot.level} demand`}
                  className="absolute z-10 -translate-x-1/2 -translate-y-1/2 text-center focus:outline-none focus-visible:ring-4 focus-visible:ring-blue-300 rounded-full"
                  style={{ left: `${hotspot.x}%`, top: `${hotspot.y}%` }}
                >
                  <span className={`mx-auto flex items-center justify-center rounded-full border-4 border-white shadow-lg font-black text-white ${hotspot.level === 'Very high' ? 'w-16 h-16 bg-red-500' : hotspot.level === 'High' ? 'w-14 h-14 bg-orange-500' : hotspot.level === 'Moderate' ? 'w-12 h-12 bg-amber-400 text-slate-950' : 'w-10 h-10 bg-green-500'}`}>
                    {hotspot.estimatedWaiting}
                  </span>
                  <span className="mt-1 block px-2 py-1 rounded-md bg-white/95 text-[10px] font-bold whitespace-nowrap shadow-xs">{hotspot.name}</span>
                </button>
              ))}

              {showBuses && busLocations.map((bus) => (
                <button
                  key={bus.id}
                  aria-label={`${bus.label}, ${bus.status}, updated ${bus.lastUpdated}`}
                  className={`absolute z-10 -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-xl border-2 border-white shadow-lg flex items-center justify-center ${bus.status === 'Location unavailable' ? 'bg-slate-400 text-white opacity-70' : 'bg-[#0066FF] text-white'}`}
                  style={{ left: `${bus.x}%`, top: `${bus.y}%` }}
                >
                  <BusFrontIcon className="w-5 h-5" />
                </button>
              ))}

              <div className="absolute bottom-5 left-5 z-10 bg-white/95 rounded-xl border border-slate-200 shadow-xs p-3 flex items-center gap-5 text-xs">
                <Legend color="bg-green-500" label="Low" />
                <Legend color="bg-amber-400" label="Moderate" />
                <Legend color="bg-orange-500" label="High" />
                <Legend color="bg-red-500" label="Very high" />
              </div>
            </section>

            <aside className="space-y-5 overflow-y-auto hide-scrollbar">
              <section className="bg-white rounded-xl border border-slate-200 p-5">
                <p className={`text-xs font-bold ${selected.level === 'Very high' ? 'text-red-600' : selected.level === 'High' ? 'text-orange-600' : selected.level === 'Moderate' ? 'text-amber-700' : 'text-green-600'}`}>{selected.level.toUpperCase()} DEMAND</p>
                <h2 className="text-xl font-black mt-1">{selected.name}</h2>
                <div className="grid grid-cols-2 gap-3 mt-5">
                  <div className="rounded-xl bg-slate-50 p-4"><UsersIcon className="w-5 h-5 text-[#0066FF]" /><p className="text-2xl font-black mt-3">{selected.estimatedWaiting}</p><p className="text-xs text-slate-500 mt-1">Estimated waiting</p></div>
                  <div className="rounded-xl bg-slate-50 p-4"><Clock3Icon className="w-5 h-5 text-[#0066FF]" /><p className="font-bold mt-3">{selected.lastUpdated}</p><p className="text-xs text-slate-500 mt-1">Last demand update</p></div>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed mt-4">{selected.recentActivity}. Estimates use aggregated terminal and consenting-user signals.</p>
                <div className="mt-4 p-3 rounded-lg bg-blue-50 border border-blue-100 text-xs text-blue-900 leading-relaxed">Ticket purchases alone are not counted as passengers physically waiting.</div>
              </section>

              <section className="bg-white rounded-xl border border-slate-200 p-5">
                <h2 className="font-bold">Bus location sources</h2>
                <div className="mt-4 space-y-3">
                  {busLocations.map((bus) => (
                    <div key={bus.id} className="p-3 rounded-lg border border-slate-200">
                      <div className="flex items-center justify-between"><p className="text-sm font-bold">{bus.label}</p><span className={`text-xs font-bold ${bus.status === 'Available' ? 'text-green-600' : bus.status === 'Location unavailable' ? 'text-red-600' : 'text-[#0066FF]'}`}>{bus.status}</span></div>
                      <p className="text-xs text-slate-500 mt-2">{bus.source}</p>
                      <p className={`text-xs mt-1 ${bus.status === 'Location unavailable' ? 'text-red-600' : 'text-slate-400'}`}>Updated {bus.lastUpdated}</p>
                    </div>
                  ))}
                </div>
              </section>

              <section className="bg-white rounded-xl border border-slate-200 p-5">
                <div className="flex gap-3"><MapPinIcon className="w-5 h-5 text-[#0066FF] shrink-0" /><div><h2 className="text-sm font-bold">Location sources stay separate</h2><p className="text-xs text-slate-500 leading-relaxed mt-1">Operator phone GPS identifies staff location. Bus GPS identifies supported buses. Aggregated signals estimate demand.</p></div></div>
              </section>
            </aside>
          </div>
        </main>
      </div>
    </div>
  )
}

function Legend({ color, label }: { color: string; label: string }) {
  return <span className="flex items-center gap-1.5"><span className={`w-2.5 h-2.5 rounded-full ${color}`} />{label}</span>
}
