"use client";

import { useV2Navigation } from "@/components/v2/navigation";
import { TransactionHistory } from "@/components/v2/screens/TransactionHistory";
import { useDemoState } from "@/components/v2/store";

export default function Page() {
  const { goTo } = useV2Navigation();
  const { transactions } = useDemoState();
  return <TransactionHistory transactions={transactions} onNavigate={goTo} />;
}
