"use client";

import { useV2Navigation } from "@/components/v2/navigation";
import { AdminVehicles } from "@/components/v2/screens/AdminVehicles";

export default function Page() {
  const { goToAdmin, logout } = useV2Navigation();
  return <AdminVehicles onNavigate={goToAdmin} onLogout={logout} />;
}
