"use client";

import { useV2Navigation } from "@/components/v2/navigation";
import { MyTickets } from "@/components/v2/screens/MyTickets";
import { useDemoState } from "@/components/v2/store";

export default function Page() {
  const { goTo, openTicket } = useV2Navigation();
  const { tickets } = useDemoState();
  return <MyTickets tickets={tickets} onNavigate={goTo} onOpenTicket={openTicket} />;
}
