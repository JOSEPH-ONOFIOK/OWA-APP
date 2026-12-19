"use client";

import { useSyncExternalStore } from "react";
import { initialPassengerTransactions, initialTickets, initialValidationRecords } from "./data/product";
import type { PassengerTicket, PassengerTransaction, ValidationRecord } from "./types/product";
import { makeTransactionReference } from "./utils/productFormat";

/**
 * Sample-data store shared by the /v2 passenger and operator screens, so a ticket
 * bought as a passenger can be validated as an operator. It lives in sessionStorage:
 * it survives a refresh and resets when the tab closes.
 *
 * Replace the actions below with lib/api calls once the backend supports tickets.
 */
interface State {
  balance: number;
  tickets: PassengerTicket[];
  transactions: PassengerTransaction[];
  validationRecords: ValidationRecord[];
}

const KEY = "owa_v2_demo";

const initialState: State = {
  balance: 2450,
  tickets: initialTickets,
  transactions: initialPassengerTransactions,
  validationRecords: initialValidationRecords,
};

let state: State | null = null;
const listeners = new Set<() => void>();

function getState(): State {
  if (state) return state;
  try {
    const saved = sessionStorage.getItem(KEY);
    state = saved ? { ...initialState, ...(JSON.parse(saved) as Partial<State>) } : initialState;
  } catch {
    state = initialState;
  }
  return state;
}

function update(change: (current: State) => State) {
  state = change(getState());
  try {
    sessionStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // Storage unavailable (e.g. private browsing): keep the in-memory copy.
  }
  listeners.forEach((listener) => listener());
}

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
};

export const useDemoState = () => useSyncExternalStore(subscribe, getState, () => initialState);

export function fundWallet(amount: number) {
  update((s) => ({
    ...s,
    balance: s.balance + amount,
    transactions: [
      {
        id: `fund-${Date.now()}`,
        reference: makeTransactionReference("FND"),
        title: "Wallet funded with card •••• 5523",
        type: "Wallet funding",
        amount,
        date: "Today",
        time: "Just now",
        status: "Completed",
      },
      ...s.transactions,
    ],
  }));
}

export function purchaseTickets(purchased: PassengerTicket[]) {
  const first = purchased[0];
  if (!first) return;
  const total = purchased.reduce((sum, ticket) => sum + ticket.total, 0);
  update((s) => ({
    ...s,
    balance: s.balance - total,
    tickets: [...purchased, ...s.tickets],
    transactions: [
      {
        id: `ticket-payment-${Date.now()}`,
        reference: makeTransactionReference("PAY"),
        title: `${first.route.origin} → ${first.route.destination}${purchased.length > 1 ? ` · ${purchased.length} tickets` : ""}`,
        type: "Ticket purchase",
        amount: -total,
        date: "Today",
        time: "Just now",
        status: "Completed",
      },
      ...s.transactions,
    ],
  }));
}

export function recordValidation(record: ValidationRecord) {
  update((s) => ({
    ...s,
    validationRecords: [record, ...s.validationRecords],
    tickets:
      record.result === "Valid"
        ? s.tickets.map((ticket) =>
            ticket.reference === record.ticketReference ? { ...ticket, status: "Used" as const, usedAt: "Just now" } : ticket,
          )
        : s.tickets,
  }));
}
