"use client"

import React from 'react'
import { BadgeTone } from '../../types/admin'

interface StatusBadgeProps {
  tone: BadgeTone
  children: React.ReactNode
  dot?: boolean
}

const TONE_STYLES: Record<BadgeTone, { badge: string; dot: string }> = {
  success: {
    badge: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20',
    dot: 'bg-emerald-500',
  },
  warning: {
    badge: 'bg-amber-50 text-amber-800 ring-amber-600/20',
    dot: 'bg-amber-500',
  },
  danger: {
    badge: 'bg-red-50 text-red-700 ring-red-600/20',
    dot: 'bg-red-500',
  },
  info: {
    badge: 'bg-blue-50 text-blue-700 ring-blue-600/20',
    dot: 'bg-blue-500',
  },
  neutral: {
    badge: 'bg-gray-100 text-gray-700 ring-gray-500/20',
    dot: 'bg-gray-400',
  },
}

export function StatusBadge({ tone, children, dot = false }: StatusBadgeProps) {
  const styles = TONE_STYLES[tone]
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-xs font-medium ring-1 ring-inset whitespace-nowrap ${styles.badge}`}
    >
      {dot && (
        <span
          aria-hidden="true"
          className={`w-1.5 h-1.5 rounded-full ${styles.dot}`}
        />
      )}
      {children}
    </span>
  )
}
