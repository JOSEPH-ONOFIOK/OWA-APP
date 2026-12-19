"use client"

import React from 'react'
import { ArrowUpIcon, MinusIcon, ArrowDownIcon } from 'lucide-react'
import { ReportPriority } from '../../types/admin'

interface PriorityLabelProps {
  priority: ReportPriority
}

const PRIORITY_STYLES: Record<
  ReportPriority,
  { className: string; icon: React.ReactNode }
> = {
  High: {
    className: 'text-red-600 font-semibold',
    icon: <ArrowUpIcon className="w-3.5 h-3.5" />,
  },
  Medium: {
    className: 'text-amber-700 font-medium',
    icon: <MinusIcon className="w-3.5 h-3.5" />,
  },
  Low: {
    className: 'text-gray-500 font-medium',
    icon: <ArrowDownIcon className="w-3.5 h-3.5" />,
  },
}

export function PriorityLabel({ priority }: PriorityLabelProps) {
  const style = PRIORITY_STYLES[priority]
  return (
    <span
      className={`inline-flex items-center gap-1 text-xs whitespace-nowrap ${style.className}`}
    >
      <span aria-hidden="true">{style.icon}</span>
      {priority}
    </span>
  )
}
