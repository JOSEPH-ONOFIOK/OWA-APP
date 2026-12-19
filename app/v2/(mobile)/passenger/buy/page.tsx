"use client";

import { useState } from "react";
import { transportRoutes } from "@/components/v2/data/product";
import { useV2Navigation } from "@/components/v2/navigation";
import { BuyTicket } from "@/components/v2/screens/BuyTicket";
import { purchaseTickets, useDemoState } from "@/components/v2/store";

export default function Page() {
  const { goTo, openTicket } = useV2Navigation();
  const { balance } = useDemoState();
  const [firstTicketId, setFirstTicketId] = useState<string | null>(null);
  return (
    <BuyTicket
      balance={balance}
      routes={transportRoutes}
      onBack={() => goTo(firstTicketId ? "myTickets" : "passengerHome")}
      onFundWallet={() => goTo("fundWallet")}
      onPurchased={(tickets) => {
        purchaseTickets(tickets);
        setFirstTicketId(tickets[0]?.id ?? null);
      }}
      onViewTicket={() => (firstTicketId ? openTicket(firstTicketId) : goTo("myTickets"))}
    />
  );
}
