"use client"

import React, { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CreditCardIcon, CheckCircleIcon, AlertCircleIcon, LoaderCircleIcon } from 'lucide-react'
import { MobileHeader } from '../components/MobileHeader'
import { formatCurrency } from '../utils/productFormat'

type FundingState = 'form' | 'processing' | 'success' | 'failed'

/** Sample data only: amounts above this are declined, so the failed state can be reached. */
const DEMO_CARD_LIMIT = 100_000

interface FundWalletProps {
  balance: number
  onBack: () => void
  onFundComplete: (amount: number) => void
}

export function FundWallet({ balance, onBack, onFundComplete }: FundWalletProps) {
  const [amount, setAmount] = useState('')
  const [state, setState] = useState<FundingState>(
    'form',
  )
  const value = Number(amount)
  const quickAmounts = [1000, 2000, 5000, 10000]

  const fund = () => {
    if (!value || value < 100) return
    setState('processing')
    window.setTimeout(() => {
      if (value > DEMO_CARD_LIMIT) {
        setState('failed')
        return
      }
      onFundComplete(value)
      setState('success')
    }, 1100)
  }

  return (
    <div className="min-h-full bg-slate-50 text-slate-950">
      <MobileHeader title="Fund wallet" subtitle="Add money before buying a ticket" onBack={onBack} />
      <main className="p-5">
        <AnimatePresence mode="wait">
          {state === 'form' && (
            <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-6">
              <section className="bg-white rounded-2xl border border-slate-200 p-4 flex justify-between items-center"><span className="text-sm text-slate-500">Current balance</span><span className="font-bold text-lg">{formatCurrency(balance)}</span></section>
              <section aria-labelledby="fund-amount" className="bg-white rounded-3xl border border-slate-200 p-6 text-center">
                <label id="fund-amount" htmlFor="fund-input" className="text-sm text-slate-500">Amount to add</label>
                <div className="flex items-center justify-center mt-3"><span className="text-3xl font-bold text-slate-400 mr-1">₦</span><input id="fund-input" inputMode="numeric" value={amount} onChange={(event) => setAmount(event.target.value.replace(/\D/g, ''))} placeholder="0" autoFocus className="w-48 text-center text-4xl font-black bg-transparent outline-none placeholder:text-slate-200" /></div>
                <p className="text-xs text-slate-400 mt-3">Minimum funding amount is ₦100</p>
              </section>
              <div className="grid grid-cols-4 gap-2">{quickAmounts.map((quick) => <button key={quick} onClick={() => setAmount(String(quick))} className={`py-2.5 rounded-xl border text-xs font-bold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0066FF] ${value === quick ? 'bg-blue-50 border-blue-300 text-[#0066FF]' : 'bg-white border-slate-200 text-slate-600'}`}>₦{quick / 1000}k</button>)}</div>
              <section><h2 className="text-sm font-semibold text-slate-700 mb-3">Payment method</h2><button className="w-full bg-white rounded-2xl border-2 border-[#0066FF] p-4 flex items-center gap-3 text-left"><span className="w-10 h-10 rounded-xl bg-blue-50 text-[#0066FF] flex items-center justify-center"><CreditCardIcon className="w-5 h-5" /></span><span className="flex-1"><span className="block text-sm font-bold">Debit card</span><span className="block text-xs text-slate-500 mt-0.5">Visa ending 5523</span></span><span className="w-4 h-4 rounded-full border-4 border-[#0066FF]" /></button></section>
              <button onClick={fund} disabled={!value || value < 100} className="w-full py-4 rounded-xl bg-[#0066FF] text-white font-bold hover:bg-[#0057D9] disabled:bg-slate-200 disabled:text-slate-400 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0066FF] focus-visible:ring-offset-2">Add {value ? formatCurrency(value) : 'money'}</button>
            </motion.div>
          )}
          {state === 'processing' && <StateView key="processing" icon={<LoaderCircleIcon className="w-10 h-10 animate-spin" />} tone="blue" title="Processing payment" body="Keep this screen open while your payment provider confirms the deposit." />}
          {state === 'success' && <div><StateView key="success" icon={<CheckCircleIcon className="w-10 h-10" />} tone="green" title="Wallet funded" body={`${formatCurrency(value)} has been added to your OWA wallet.`} /><button onClick={onBack} className="w-full py-4 rounded-xl bg-[#0066FF] text-white font-bold">Return to dashboard</button></div>}
          {state === 'failed' && <div><StateView key="failed" icon={<AlertCircleIcon className="w-10 h-10" />} tone="red" title="Payment failed" body="No money was added to your wallet. Check your card or try another payment method." /><button onClick={() => setState('form')} className="w-full py-4 rounded-xl bg-[#0066FF] text-white font-bold">Try again</button></div>}
        </AnimatePresence>
      </main>
    </div>
  )
}

function StateView({ icon, tone, title, body }: { icon: React.ReactNode; tone: 'blue' | 'green' | 'red'; title: string; body: string }) {
  const styles = tone === 'green' ? 'bg-green-50 text-green-600' : tone === 'red' ? 'bg-red-50 text-red-600' : 'bg-blue-50 text-[#0066FF]'
  return <motion.section initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="min-h-[55vh] flex flex-col items-center justify-center text-center"><span className={`w-20 h-20 rounded-full flex items-center justify-center ${styles}`}>{icon}</span><h2 className="text-2xl font-bold mt-6">{title}</h2><p className="text-slate-500 mt-2 max-w-xs leading-relaxed">{body}</p></motion.section>
}
