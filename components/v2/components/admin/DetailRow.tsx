"use client"

import React from 'react'

interface DetailRowProps {
  label: string
  children: React.ReactNode
  emphasis?: boolean
}

export function DetailRow({ label, children, emphasis = false }: DetailRowProps) {
  return (
    <div className="flex items-start justify-between gap-6 py-3">
      <dt className="text-sm text-gray-500 shrink-0">{label}</dt>
      <dd
        className={`text-sm text-right tabular-nums ${
          emphasis ? 'font-bold text-gray-900' : 'font-medium text-gray-900'
        }`}
      >
        {children}
      </dd>
    </div>
  )
}
