"use client";

import { useV2Navigation } from "@/components/v2/navigation";
import { AdminActiveDrivers } from "@/components/v2/screens/AdminActiveDrivers";

export default function Page() {
  const { goToAdmin, logout } = useV2Navigation();
  return <AdminActiveDrivers onNavigate={goToAdmin} onLogout={logout} />;
}
