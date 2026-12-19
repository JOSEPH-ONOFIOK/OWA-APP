"use client"

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import {
  AlertCircleIcon,
  CheckCircleIcon,
  Clock3Icon,
  MapPinIcon,
  MinusIcon,
  PlusIcon,
  WalletIcon,
} from 'lucide-react'
import { MobileHeader } from '../components/MobileHeader'
import { PassengerTicket, TransportRoute } from '../types/product'
import { formatCurrency, makeTicketReference } from '../utils/productFormat'

interface BuyTicketProps {
  balance: number
  routes: TransportRoute[]
  onBack: () => void
  onFundWallet: () => void
  onPurchased: (tickets: PassengerTicket[]) => void
  onViewTicket: () => void
}

type Step = 'route' | 'review' | 'success'

export function BuyTicket({
  balance,
  routes,
  onBack,
  onFundWallet,
  onPurchased,
  onViewTicket,
}: BuyTicketProps) {
  const [step, setStep] = useState<Step>('route')
  const [selected, setSelected] = useState<TransportRoute | null>(
    null,
  )
  const [quantity, setQuantity] = useState(1)
  const total = (selected?.fare ?? 0) * quantity
  const insufficient = balance < total

  const purchase = () => {
    if (!selected || insufficient) return
    const purchasedAt = 'Just now'
    const tickets = Array.from({ length: quantity }, (_, index) => ({
      id: `ticket-${Date.now()}-${index}`,
      reference: makeTicketReference(),
      passengerName: 'Adaeze Okonkwo',
      passengerId: 'STU-2024-0847',
      route: selected,
      quantity: 1,
      total: selected.fare,
      purchasedAt,
      validUntil: 'Today, 11:59 PM',
      status: 'Active' as const,
    }))
    onPurchased(tickets)
    setStep('success')
  }

  const headerTitle =
    step === 'route'
      ? 'Buy ticket'
      : step === 'review'
        ? 'Review purchase'
        : 'Ticket purchased'

  return (
    <div className="min-h-full bg-slate-50 text-slate-950">
      <MobileHeader
        title={headerTitle}
        subtitle={step === 'route' ? 'Choose where you are going' : undefined}
        onBack={step === 'review' ? () => setStep('route') : onBack}
      />
      <main className="p-5">
        {step === 'route' && (
          <div className="space-y-3">
            {routes
              .filter((route) => route.active)
              .map((route, index) => (
                <motion.button
                  key={route.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.22, delay: index * 0.03 }}
                  onClick={() => {
                    setSelected(route)
                    setStep('review')
                  }}
                  className="w-full bg-white border border-slate-200 rounded-2xl p-5 text-left hover:border-blue-300 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0066FF]"
                >
                  <div className="flex items-start gap-3">
                    <span className="w-10 h-10 rounded-xl bg-blue-50 text-[#0066FF] flex items-center justify-center shrink-0">
                      <MapPinIcon className="w-5 h-5" />
                    </span>
                    <span className="flex-1 min-w-0">
                      <span className="block font-bold">{route.origin}</span>
                      <span className="block text-sm text-slate-400 my-0.5">to</span>
                      <span className="block font-bold">{route.destination}</span>
                    </span>
                    <span className="font-black text-lg">{formatCurrency(route.fare)}</span>
                  </div>
                  <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between gap-2 text-xs text-slate-500">
                    <span className="flex items-center gap-1.5"><Clock3Icon className="w-3.5 h-3.5" />{route.duration}</span>
                    <span>Next · {route.nextDeparture}</span>
                    <span>{route.frequency}</span>
                  </div>
                </motion.button>
              ))}
          </div>
        )}

        {step === 'review' && selected && (
          <div className="space-y-5">
            <section className="bg-white rounded-2xl border border-slate-200 p-5">
              <p className="text-xs font-semibold text-[#0066FF]">SELECTED ROUTE</p>
              <h2 className="text-xl font-bold mt-2">{selected.origin} → {selected.destination}</h2>
              <p className="text-sm text-slate-500 mt-2">{selected.duration} · Next departure {selected.nextDeparture}</p>
            </section>

            <section className="bg-white rounded-2xl border border-slate-200 p-5 flex items-center justify-between gap-4">
              <div><h2 className="font-bold">Number of tickets</h2><p className="text-sm text-slate-500 mt-1">Each ticket gets its own reference</p></div>
              <div className="flex items-center gap-3">
                <button onClick={() => setQuantity((value) => Math.max(1, value - 1))} aria-label="Remove one ticket" className="w-9 h-9 rounded-full border border-slate-200 flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0066FF]"><MinusIcon className="w-4 h-4" /></button>
                <span className="w-5 text-center font-bold">{quantity}</span>
                <button onClick={() => setQuantity((value) => Math.min(4, value + 1))} aria-label="Add one ticket" className="w-9 h-9 rounded-full border border-slate-200 flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0066FF]"><PlusIcon className="w-4 h-4" /></button>
              </div>
            </section>

            <section className="bg-white rounded-2xl border border-slate-200 p-5">
              <div className="flex items-center gap-2 mb-4"><WalletIcon className="w-5 h-5 text-[#0066FF]" /><h2 className="font-bold">Pay with OWA Wallet</h2></div>
              <dl className="space-y-3 text-sm">
                <div className="flex justify-between"><dt className="text-slate-500">Fare</dt><dd>{formatCurrency(selected.fare)} × {quantity}</dd></div>
                <div className="flex justify-between"><dt className="text-slate-500">Wallet balance</dt><dd>{formatCurrency(balance)}</dd></div>
                <div className="pt-3 border-t border-slate-100 flex justify-between text-base font-bold"><dt>Total</dt><dd>{formatCurrency(total)}</dd></div>
              </dl>
            </section>

            {insufficient && (
              <div role="alert" className="rounded-2xl border border-amber-200 bg-amber-50 p-4 flex gap-3">
                <AlertCircleIcon className="w-5 h-5 text-amber-700 shrink-0" />
                <div><p className="text-sm font-bold text-amber-900">Insufficient wallet balance</p><p className="text-sm text-amber-800 mt-1">Add {formatCurrency(total - balance)} to complete this purchase.</p><button onClick={onFundWallet} className="text-sm font-bold text-[#0066FF] mt-3">Fund wallet</button></div>
              </div>
            )}

            <button onClick={purchase} disabled={insufficient} className="w-full py-4 rounded-xl bg-[#0066FF] text-white font-bold hover:bg-[#0057D9] disabled:bg-slate-200 disabled:text-slate-400 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0066FF] focus-visible:ring-offset-2">
              Confirm and pay {formatCurrency(total)}
            </button>
          </div>
        )}

        {step === 'success' && (
          <motion.section initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="min-h-[70vh] flex flex-col items-center justify-center text-center">
            <span className="w-20 h-20 rounded-full bg-green-50 text-green-600 flex items-center justify-center"><CheckCircleIcon className="w-10 h-10" /></span>
            <h2 className="text-2xl font-bold mt-6">{quantity === 1 ? 'Your ticket is ready' : `${quantity} tickets are ready`}</h2>
            <p className="text-slate-500 mt-2 max-w-xs">Payment was confirmed and each ticket received a unique reference. Present one QR code per passenger.</p>
            <button onClick={onViewTicket} className="w-full mt-8 py-4 rounded-xl bg-[#0066FF] text-white font-bold hover:bg-[#0057D9] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0066FF] focus-visible:ring-offset-2">View first ticket</button>
          </motion.section>
        )}
      </main>
    </div>
  )
}
