"use client";

import { useV2Navigation } from "@/components/v2/navigation";
import { AdminDemand } from "@/components/v2/screens/AdminDemand";

export default function Page() {
  const { goToAdmin, logout } = useV2Navigation();
  return <AdminDemand onNavigate={goToAdmin} onLogout={logout} />;
}
