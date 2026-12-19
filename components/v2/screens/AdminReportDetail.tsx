"use client"

import React, { useState } from 'react'
import {
  ArrowUpRightIcon,
  CheckCircleIcon,
  RotateCcwIcon,
  SendIcon,
} from 'lucide-react'
import { AdminDetailLayout } from '../components/admin/AdminDetailLayout'
import { DetailCard } from '../components/admin/DetailCard'
import { StatusBadge } from '../components/admin/StatusBadge'
import { PriorityLabel } from '../components/admin/PriorityLabel'
import { DetailRow } from '../components/admin/DetailRow'
import { AdminReport, ReportStatus } from '../types/admin'
import { initialsFor, toneForStatus } from '../utils/adminStatus'

interface AdminReportDetailProps {
  report: AdminReport
  onBack: () => void
  onUpdateStatus: (id: string, status: ReportStatus) => void
  onAddNote: (id: string, text: string) => void
  onNavigate: (page: string) => void
  onLogout: () => void
}

const STATUSES: ReportStatus[] = ['Open', 'In Progress', 'Resolved']

export function AdminReportDetail({
  report: item,
  onBack,
  onUpdateStatus,
  onAddNote,
  onNavigate,
  onLogout,
}: AdminReportDetailProps) {
  const [note, setNote] = useState('')

  const handleAddNote = (event: React.FormEvent) => {
    event.preventDefault()
    const text = note.trim()
    if (!text) return
    onAddNote(item.id, text)
    setNote('')
  }

  const isResolved = item.status === 'Resolved'

  return (
    <AdminDetailLayout
      activePage="reports"
      parentLabel="Reports"
      crumb={item.id}
      eyebrow={`Reported ${item.date}`}
      title={item.subject}
      badges={
        <>
          <StatusBadge tone={toneForStatus(item.status)} dot>
            {item.status}
          </StatusBadge>
          <StatusBadge tone="neutral">{item.type}</StatusBadge>
          <span className="w-px h-4 bg-gray-200" aria-hidden="true" />
          <PriorityLabel priority={item.priority} />
        </>
      }
      actions={
        isResolved ? (
          <button
            onClick={() => onUpdateStatus(item.id, 'Open')}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-gray-300 bg-white text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0066FF]"
          >
            <RotateCcwIcon className="w-4 h-4" />
            Reopen issue
          </button>
        ) : (
          <button
            onClick={() => onUpdateStatus(item.id, 'Resolved')}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#0066FF] text-sm font-semibold text-white hover:bg-[#0057D9] transition-colors shadow-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0066FF] focus-visible:ring-offset-2"
          >
            <CheckCircleIcon className="w-4 h-4" />
            Mark as resolved
          </button>
        )
      }
      onBack={onBack}
      onNavigate={onNavigate}
      onLogout={onLogout}
      aside={
        <>
          <DetailCard title="Status">
            <div
              role="group"
              aria-label="Set report status"
              className="grid grid-cols-3 gap-1 p-1 rounded-lg bg-gray-100"
            >
              {STATUSES.map((status) => {
                const isActive = item.status === status
                return (
                  <button
                    key={status}
                    onClick={() => onUpdateStatus(item.id, status)}
                    aria-pressed={isActive}
                    className={`py-2 rounded-md text-xs font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0066FF] ${
                      isActive
                        ? 'bg-white text-gray-900 shadow-xs'
                        : 'text-gray-500 hover:text-gray-800'
                    }`}
                  >
                    {status}
                  </button>
                )
              })}
            </div>
          </DetailCard>

          <DetailCard title="Reporter">
            <div className="flex items-center gap-3">
              <span
                className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold shrink-0 ${
                  item.reporter.role === 'Passenger'
                    ? 'bg-blue-50 text-[#0066FF]'
                    : 'bg-slate-100 text-slate-700'
                }`}
              >
                {initialsFor(item.reporter.name)}
              </span>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-gray-900">
                  {item.reporter.name}
                </p>
                <p className="text-xs text-gray-500">{item.reporter.role}</p>
              </div>
            </div>
            <dl className="divide-y divide-gray-100 mt-3">
              <DetailRow label="Contact">{item.reporter.contact}</DetailRow>
              <DetailRow label="Report ID">
                <span className="font-mono">{item.id}</span>
              </DetailRow>
              <DetailRow label="Type">{item.type}</DetailRow>
            </dl>
          </DetailCard>
        </>
      }
    >
      <DetailCard title="Description">
        <p className="text-sm text-gray-700 leading-relaxed">{item.description}</p>

        {item.relatedTransaction && (
          <button
            onClick={() => onNavigate('transactions')}
            className="mt-5 w-full flex items-center justify-between gap-3 rounded-lg border border-gray-200 px-4 py-3 text-left hover:border-blue-200 hover:bg-blue-50/50 transition-colors group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0066FF]"
          >
            <div>
              <p className="text-xs text-gray-500">Related transaction</p>
              <p className="text-sm font-semibold text-gray-900 font-mono">
                {item.relatedTransaction}
              </p>
            </div>
            <span className="flex items-center gap-1 text-xs font-semibold text-[#0066FF] group-hover:text-[#0057D9]">
              View in Transactions
              <ArrowUpRightIcon className="w-3.5 h-3.5" />
            </span>
          </button>
        )}
      </DetailCard>

      <DetailCard
        title={`Activity${item.notes.length ? ` · ${item.notes.length}` : ''}`}
      >
        {item.notes.length === 0 ? (
          <p className="text-sm text-gray-500 py-2">
            No notes yet. Add the first update below.
          </p>
        ) : (
          <ol className="space-y-3">
            {item.notes.map((entry) => (
              <li
                key={entry.id}
                className={`rounded-lg p-4 border ${
                  entry.role === 'Admin'
                    ? 'bg-blue-50/60 border-blue-100'
                    : 'bg-gray-50 border-gray-200'
                }`}
              >
                <div className="flex items-center justify-between gap-3 mb-1">
                  <p className="text-xs font-semibold text-gray-900">
                    {entry.author}
                    {entry.role === 'Admin' && (
                      <span className="ml-1.5 font-medium text-[#0066FF]">
                        Admin
                      </span>
                    )}
                  </p>
                  <p className="text-xs text-gray-500 shrink-0">{entry.time}</p>
                </div>
                <p className="text-sm text-gray-700 leading-relaxed">
                  {entry.text}
                </p>
              </li>
            ))}
          </ol>
        )}

        <form onSubmit={handleAddNote} className="mt-5 pt-5 border-t border-gray-100">
          <label
            htmlFor="report-note"
            className="block text-sm font-semibold text-gray-900 mb-2"
          >
            Add an update
          </label>
          <textarea
            id="report-note"
            value={note}
            onChange={(event) => setNote(event.target.value)}
            rows={3}
            placeholder="Write an update or internal note…"
            className="w-full px-3 py-2.5 rounded-lg border border-gray-300 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#0066FF] focus:border-[#0066FF] resize-none"
          />
          <div className="flex justify-end mt-3">
            <button
              type="submit"
              disabled={!note.trim()}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-900 text-sm font-semibold text-white hover:bg-gray-800 disabled:bg-gray-200 disabled:text-gray-400 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0066FF]"
            >
              <SendIcon className="w-4 h-4" />
              Add note
            </button>
          </div>
        </form>
      </DetailCard>
    </AdminDetailLayout>
  )
}
