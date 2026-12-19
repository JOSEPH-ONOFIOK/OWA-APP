"use client";

import { useRouter } from "next/navigation";
import type { MobileScreen } from "./types/product";

const SCREEN_PATHS: Record<MobileScreen, string> = {
  splash: "/v2",
  passengerAuth: "/v2/passenger/sign-in",
  passengerHome: "/v2/passenger",
  fundWallet: "/v2/passenger/wallet",
  buyTicket: "/v2/passenger/buy",
  myTickets: "/v2/passenger/tickets",
  ticketDetail: "/v2/passenger/tickets",
  transactionHistory: "/v2/passenger/activity",
  passengerProfile: "/v2/passenger/profile",
  operatorLogin: "/v2/operator/sign-in",
  operatorDashboard: "/v2/operator",
  operatorScan: "/v2/operator/scan",
  operatorMap: "/v2/operator/map",
  operatorActivity: "/v2/operator/activity",
  operatorProfile: "/v2/operator/profile",
};

export function useV2Navigation() {
  const router = useRouter();
  return {
    goTo: (screen: MobileScreen) => router.push(SCREEN_PATHS[screen]),
    openTicket: (id: string) => router.push(`/v2/passenger/tickets/${encodeURIComponent(id)}`),
    goToAdmin: (page: string) => router.push(page === "dashboard" ? "/v2/admin" : `/v2/admin/${page}`),
    logout: () => router.push("/v2"),
  };
}
