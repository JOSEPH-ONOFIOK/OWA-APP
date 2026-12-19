"use client";

import { useV2Navigation } from "@/components/v2/navigation";
import { AdminSettings } from "@/components/v2/screens/AdminSettings";

export default function Page() {
  const { goToAdmin, logout } = useV2Navigation();
  return <AdminSettings onNavigate={goToAdmin} onLogout={logout} />;
}
