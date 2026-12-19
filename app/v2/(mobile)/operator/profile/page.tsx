"use client";

import { useV2Navigation } from "@/components/v2/navigation";
import { OperatorProfile } from "@/components/v2/screens/OperatorProfile";

export default function Page() {
  const { goTo, logout } = useV2Navigation();
  return <OperatorProfile onNavigate={goTo} onLogout={logout} />;
}
