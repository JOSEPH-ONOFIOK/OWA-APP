"use client";

import { useV2Navigation } from "@/components/v2/navigation";
import { AdminLogin } from "@/components/v2/screens/AdminLogin";

export default function Page() {
  const { goToAdmin, logout } = useV2Navigation();
  return <AdminLogin onBack={logout} onComplete={() => goToAdmin("dashboard")} />;
}
