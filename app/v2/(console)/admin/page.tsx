"use client";

import { useV2Navigation } from "@/components/v2/navigation";
import { AdminDashboard } from "@/components/v2/screens/AdminDashboard";

export default function Page() {
  const { goToAdmin, logout } = useV2Navigation();
  return <AdminDashboard onNavigate={goToAdmin} onLogout={logout} />;
}
