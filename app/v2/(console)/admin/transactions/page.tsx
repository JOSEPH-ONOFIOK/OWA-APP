"use client";

import { useV2Navigation } from "@/components/v2/navigation";
import { AdminTransactions } from "@/components/v2/screens/AdminTransactions";

export default function Page() {
  const { goToAdmin, logout } = useV2Navigation();
  return <AdminTransactions onNavigate={goToAdmin} onLogout={logout} />;
}
