"use client";

import { useV2Navigation } from "@/components/v2/navigation";
import { OperatorLogin } from "@/components/v2/screens/OperatorLogin";

export default function Page() {
  const { goTo, logout } = useV2Navigation();
  return <OperatorLogin onBack={logout} onComplete={() => goTo("operatorDashboard")} />;
}
