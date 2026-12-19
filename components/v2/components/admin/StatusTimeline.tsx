"use client"

import React from 'react'
import { CheckIcon, XIcon } from 'lucide-react'

export interface TimelineStep {
  label: string
  time?: string
  state: 'done' | 'current' | 'failed' | 'upcoming'
}

interface StatusTimelineProps {
  steps: TimelineStep[]
}

export function StatusTimeline({ steps }: StatusTimelineProps) {
  return (
    <ol className="space-y-0">
      {steps.map((step, index) => {
        const isLast = index === steps.length - 1
        return (
          <li key={step.label} className="relative flex gap-3 pb-5 last:pb-0">
            {!isLast && (
              <span
                aria-hidden="true"
                className={`absolute left-[11px] top-6 bottom-0 w-px ${
                  step.state === 'done' ? 'bg-emerald-200' : 'bg-gray-200'
                }`}
              />
            )}
            <StepMarker state={step.state} />
            <div className="pt-0.5 min-w-0">
              <p
                className={`text-sm font-medium ${
                  step.state === 'upcoming'
                    ? 'text-gray-400'
                    : step.state === 'failed'
                      ? 'text-red-700'
                      : 'text-gray-900'
                }`}
              >
                {step.label}
              </p>
              {step.time && (
                <p className="text-xs text-gray-500 mt-0.5">{step.time}</p>
              )}
            </div>
          </li>
        )
      })}
    </ol>
  )
}

function StepMarker({ state }: { state: TimelineStep['state'] }) {
  if (state === 'done') {
    return (
      <span className="relative z-10 w-6 h-6 rounded-full bg-emerald-500 text-white flex items-center justify-center shrink-0">
        <CheckIcon className="w-3.5 h-3.5" strokeWidth={3} />
      </span>
    )
  }
  if (state === 'failed') {
    return (
      <span className="relative z-10 w-6 h-6 rounded-full bg-red-500 text-white flex items-center justify-center shrink-0">
        <XIcon className="w-3.5 h-3.5" strokeWidth={3} />
      </span>
    )
  }
  if (state === 'current') {
    return (
      <span className="relative z-10 w-6 h-6 rounded-full bg-white border-2 border-purple-600 flex items-center justify-center shrink-0">
        <span className="w-2 h-2 rounded-full bg-purple-600" />
      </span>
    )
  }
  return (
    <span className="relative z-10 w-6 h-6 rounded-full bg-white border-2 border-gray-200 shrink-0" />
  )
}
