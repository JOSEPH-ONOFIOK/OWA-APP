"use client";

import { transportRoutes } from "@/components/v2/data/product";
import { useV2Navigation } from "@/components/v2/navigation";
import { StudentHome } from "@/components/v2/screens/StudentHome";
import { useDemoState } from "@/components/v2/store";

export default function Page() {
  const { goTo, openTicket } = useV2Navigation();
  const { balance, tickets, transactions } = useDemoState();
  return (
    <StudentHome balance={balance} tickets={tickets} transactions={transactions} routes={transportRoutes} onNavigate={goTo} onOpenTicket={openTicket} />
  );
}
