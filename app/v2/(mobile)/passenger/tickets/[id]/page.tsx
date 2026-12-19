"use client";

import { useParams } from "next/navigation";
import { MobileHeader } from "@/components/v2/components/MobileHeader";
import { useV2Navigation } from "@/components/v2/navigation";
import { TicketDetail } from "@/components/v2/screens/TicketDetail";
import { useDemoState } from "@/components/v2/store";

export default function Page() {
  const { id } = useParams<{ id: string }>();
  const { goTo } = useV2Navigation();
  const { tickets } = useDemoState();
  const ticket = tickets.find((item) => item.id === decodeURIComponent(id));
  const back = () => goTo("myTickets");
  if (!ticket) {
    return (
      <>
        <MobileHeader title="E-ticket" onBack={back} />
        <p className="p-5 py-16 text-center text-sm text-slate-500">We couldn&apos;t find this ticket.</p>
      </>
    );
  }
  return <TicketDetail ticket={ticket} onBack={back} />;
}
