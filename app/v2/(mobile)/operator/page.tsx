"use client";

import { useV2Navigation } from "@/components/v2/navigation";
import { OperatorDashboard } from "@/components/v2/screens/OperatorDashboard";
import { useDemoState } from "@/components/v2/store";

export default function Page() {
  const { goTo } = useV2Navigation();
  const { validationRecords } = useDemoState();
  return <OperatorDashboard records={validationRecords} onNavigate={goTo} />;
}
