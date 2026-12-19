"use client"

import React, { useState } from 'react'
import {
  AlertTriangleIcon,
  CameraIcon,
  CheckCircleIcon,
  KeyboardIcon,
  LoaderCircleIcon,
  RotateCcwIcon,
  ScanLineIcon,
  ShieldCheckIcon,
  WifiOffIcon,
  XCircleIcon,
} from 'lucide-react'
import { MobileHeader } from '../components/MobileHeader'
import { OperatorBottomNav, OperatorTab } from '../components/OperatorBottomNav'
import {
  MobileScreen,
  PassengerTicket,
  ValidationRecord,
  ValidationResult,
} from '../types/product'

interface OperatorScanProps {
  tickets: PassengerTicket[]
  onNavigate: (screen: MobileScreen) => void
  onRecord: (record: ValidationRecord) => void
}

type Mode = 'camera' | 'manual'
type ScanState = 'ready' | 'checking' | 'result'

export function OperatorScan({ tickets, onNavigate, onRecord }: OperatorScanProps) {
  const activeReference = tickets.find((ticket) => ticket.status === 'Active')?.reference ?? ''
  const [mode, setMode] = useState<Mode>('camera')
  const [state, setState] = useState<ScanState>('ready')
  // Until the operator types one, offer the next active ticket.
  const [typedReference, setReference] = useState<string | null>(null)
  const reference = typedReference ?? activeReference
  const [result, setResult] = useState<ValidationResult>(
    'Valid',
  )
  const [validatedTicket, setValidatedTicket] = useState<PassengerTicket | null>(
    null,
  )

  const navigateTab = (tab: OperatorTab) => {
    if (tab === 'dashboard') onNavigate('operatorDashboard')
    if (tab === 'scan') onNavigate('operatorScan')
    if (tab === 'map') onNavigate('operatorMap')
    if (tab === 'activity') onNavigate('operatorActivity')
    if (tab === 'profile') onNavigate('operatorProfile')
  }

  const validate = () => {
    const normalized = reference.trim().toUpperCase()
    if (!normalized) return
    setReference(normalized)
    setState('checking')

    window.setTimeout(() => {
      const ticket = tickets.find((item) => item.reference.toUpperCase() === normalized) ?? null
      let nextResult: ValidationResult
      if (normalized.includes('NETWORK')) nextResult = 'Network error'
      else if (!ticket) nextResult = 'Invalid'
      else if (ticket.status === 'Used') nextResult = 'Already used'
      else if (ticket.status === 'Expired') nextResult = 'Expired'
      else nextResult = 'Valid'

      setResult(nextResult)
      setValidatedTicket(ticket)
      setState('result')

      if (nextResult !== 'Network error') {
        onRecord({
          id: `val-${Date.now()}`,
          ticketReference: normalized,
          passenger: ticket?.passengerName ?? '—',
          route: ticket
            ? `${ticket.route.origin} → ${ticket.route.destination}`
            : 'Could not verify',
          amount: nextResult === 'Valid' ? ticket?.total ?? 0 : 0,
          date: 'Today',
          time: 'Just now',
          result: nextResult,
        })
      }
    }, 850)
  }

  const reset = () => {
    setState('ready')
    setReference(null)
    setValidatedTicket(null)
  }

  return (
    <div className="min-h-full bg-slate-950 text-white pb-28">
      <MobileHeader title="Scan ticket" subtitle="Main Gate Terminal" />
      <main className="p-5">
        {state === 'ready' && (
          <>
            <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-white/10">
              <button onClick={() => setMode('camera')} className={`py-2.5 rounded-lg text-sm font-semibold flex items-center justify-center gap-2 transition-colors ${mode === 'camera' ? 'bg-white text-slate-950' : 'text-slate-300'}`}><CameraIcon className="w-4 h-4" /> Camera</button>
              <button onClick={() => setMode('manual')} className={`py-2.5 rounded-lg text-sm font-semibold flex items-center justify-center gap-2 transition-colors ${mode === 'manual' ? 'bg-white text-slate-950' : 'text-slate-300'}`}><KeyboardIcon className="w-4 h-4" /> Manual</button>
            </div>

            {mode === 'camera' ? (
              <section className="mt-5">
                <div className="relative aspect-square rounded-3xl overflow-hidden border border-white/10 bg-slate-900 flex items-center justify-center">
                  <div className="absolute inset-0 opacity-30" style={{ backgroundImage: 'linear-gradient(#334155 1px, transparent 1px), linear-gradient(90deg, #334155 1px, transparent 1px)', backgroundSize: '32px 32px' }} />
                  <div className="relative w-64 h-64" aria-label="Camera scanning frame">
                    <span className="absolute left-0 top-0 w-14 h-14 border-l-4 border-t-4 border-[#0066FF] rounded-tl-2xl" />
                    <span className="absolute right-0 top-0 w-14 h-14 border-r-4 border-t-4 border-[#0066FF] rounded-tr-2xl" />
                    <span className="absolute left-0 bottom-0 w-14 h-14 border-l-4 border-b-4 border-[#0066FF] rounded-bl-2xl" />
                    <span className="absolute right-0 bottom-0 w-14 h-14 border-r-4 border-b-4 border-[#0066FF] rounded-br-2xl" />
                    <span className="absolute left-5 right-5 top-1/2 h-0.5 bg-[#0066FF] shadow-lg shadow-blue-500" />
                  </div>
                </div>
                <p className="text-center text-sm text-slate-300 mt-4">Place the passenger QR code inside the frame.</p>
                <button onClick={validate} disabled={!reference} className="w-full mt-5 py-4 rounded-xl bg-[#0066FF] text-white font-bold flex items-center justify-center gap-2 disabled:opacity-50"><ScanLineIcon className="w-5 h-5" /> Simulate camera scan</button>
                <p className="text-center text-xs text-slate-500 mt-3">Uses the active demonstration ticket shown in the passenger app.</p>
              </section>
            ) : (
              <section className="mt-8">
                <label htmlFor="ticket-reference" className="block text-sm font-semibold">Ticket reference</label>
                <p id="ticket-hint" className="text-xs text-slate-400 mt-1">Enter the exact reference printed below the passenger QR code.</p>
                <input id="ticket-reference" aria-describedby="ticket-hint" value={reference} onChange={(event) => setReference(event.target.value.toUpperCase())} placeholder="OWA-TKT-XXXXXX" className="w-full mt-3 px-4 py-4 rounded-xl bg-white/10 border border-white/15 text-white font-mono uppercase placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-[#0066FF]" />
                <button onClick={validate} disabled={!reference.trim()} className="w-full mt-4 py-4 rounded-xl bg-[#0066FF] text-white font-bold disabled:opacity-40">Verify ticket</button>
              </section>
            )}

            <div className="mt-7 p-4 rounded-xl bg-white/5 border border-white/10 flex gap-3"><ShieldCheckIcon className="w-5 h-5 text-blue-400 shrink-0" /><p className="text-xs text-slate-300 leading-relaxed">A scan is not boarding approval. This prototype checks the ticket record and only marks an Active ticket Used after a successful result.</p></div>
          </>
        )}

        {state === 'checking' && (
          <section className="min-h-[65vh] flex flex-col items-center justify-center text-center"><span className="w-20 h-20 rounded-full bg-blue-500/15 text-blue-400 flex items-center justify-center"><LoaderCircleIcon className="w-10 h-10 animate-spin" /></span><h2 className="text-2xl font-bold mt-6">Verifying ticket</h2><p className="text-slate-400 mt-2 max-w-xs">Checking the ticket reference and current usage status before boarding.</p></section>
        )}

        {state === 'result' && (
          <ValidationResultView result={result} reference={reference} ticket={validatedTicket} onAgain={reset} />
        )}
      </main>
      <OperatorBottomNav activeTab="scan" onNavigate={navigateTab} />
    </div>
  )
}

function ValidationResultView({ result, reference, ticket, onAgain }: { result: ValidationResult; reference: string; ticket: PassengerTicket | null; onAgain: () => void }) {
  const valid = result === 'Valid'
  const warning = result === 'Already used' || result === 'Expired'
  const network = result === 'Network error'
  const styles = valid ? 'bg-green-500 text-white' : warning ? 'bg-amber-400 text-slate-950' : 'bg-red-500 text-white'
  const Icon = valid ? CheckCircleIcon : network ? WifiOffIcon : warning ? AlertTriangleIcon : XCircleIcon
  const title = valid ? 'Ticket Valid' : result
  const body = valid
    ? 'Backend verification succeeded. Boarding is permitted and this ticket is now marked Used.'
    : result === 'Already used'
      ? 'This ticket has already been validated. Do not approve another boarding.'
      : result === 'Expired'
        ? 'The validity period has ended. Ask the passenger to purchase a new ticket.'
        : result === 'Network error'
          ? 'The validation service could not be reached. Do not approve boarding automatically.'
          : 'This reference does not match a verifiable OWA ticket. Boarding is not approved.'

  return (
    <section className="min-h-[70vh] flex flex-col items-center justify-center text-center">
      <span className={`w-24 h-24 rounded-full flex items-center justify-center ${styles}`}><Icon className="w-12 h-12" /></span>
      <h2 className="text-3xl font-black mt-6">{title}</h2>
      <p className="text-slate-300 mt-3 max-w-sm leading-relaxed">{body}</p>
      <div className="w-full mt-8 rounded-2xl bg-white/10 border border-white/10 p-5 text-left">
        <Detail label="Ticket reference" value={reference.toUpperCase()} mono />
        {ticket && <><Detail label="Passenger" value={ticket.passengerName} /><Detail label="Route" value={`${ticket.route.origin} → ${ticket.route.destination}`} /></>}
        <Detail label="Validation time" value="Just now" />
      </div>
      <button onClick={onAgain} className="w-full mt-5 py-4 rounded-xl bg-white text-slate-950 font-bold flex items-center justify-center gap-2"><RotateCcwIcon className="w-5 h-5" /> {network ? 'Retry validation' : 'Scan next ticket'}</button>
    </section>
  )
}

function Detail({ label, value, mono = false }: { label: string; value: string; mono?: boolean }) {
  return <div className="flex justify-between gap-4 py-3 border-b border-white/10 last:border-0"><span className="text-sm text-slate-400">{label}</span><span className={`text-sm font-semibold text-right ${mono ? 'font-mono' : ''}`}>{value}</span></div>
}
