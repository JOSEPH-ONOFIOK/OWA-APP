"use client"

import React from 'react'

interface DetailCardProps {
  title?: string
  action?: React.ReactNode
  children: React.ReactNode
  padded?: boolean
}

export function DetailCard({
  title,
  action,
  children,
  padded = true,
}: DetailCardProps) {
  return (
    <section className="bg-white rounded-xl border border-gray-200">
      {title && (
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between gap-4">
          <h2 className="text-sm font-semibold text-gray-900">{title}</h2>
          {action}
        </div>
      )}
      <div className={padded ? 'px-6 py-5' : ''}>{children}</div>
    </section>
  )
}
