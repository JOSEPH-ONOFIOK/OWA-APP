"use client"

import React, { useMemo } from 'react'
import QRCode from 'qrcode'

interface TicketQrCodeProps {
  ticketReference: string
  sizeClassName?: string
}

const QUIET_ZONE = 4

/** A real, scannable QR code for the ticket. */
export function TicketQrCode({ ticketReference, sizeClassName = 'w-56 h-56' }: TicketQrCodeProps) {
  const { size, path } = useMemo(() => {
    const { modules } = QRCode.create(`owa://ticket/verify?id=${encodeURIComponent(ticketReference)}`, { errorCorrectionLevel: 'M' })
    let d = ''
    for (let row = 0; row < modules.size; row++) {
      for (let col = 0; col < modules.size; col++) {
        if (modules.get(row, col)) d += `M${col} ${row}h1v1h-1z`
      }
    }
    return { size: modules.size, path: d }
  }, [ticketReference])
  const box = size + QUIET_ZONE * 2
  return (
    <svg viewBox={`${-QUIET_ZONE} ${-QUIET_ZONE} ${box} ${box}`} className={sizeClassName} role="img" aria-label={`Ticket QR code for ${ticketReference}`} shapeRendering="crispEdges">
      <rect x={-QUIET_ZONE} y={-QUIET_ZONE} width={box} height={box} fill="#ffffff" />
      <path d={path} fill="#0F172A" />
    </svg>
  )
}
