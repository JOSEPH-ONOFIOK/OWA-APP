"use client";

import { useV2Navigation } from "@/components/v2/navigation";
import { AdminReports } from "@/components/v2/screens/AdminReports";

export default function Page() {
  const { goToAdmin, logout } = useV2Navigation();
  return <AdminReports onNavigate={goToAdmin} onLogout={logout} />;
}
