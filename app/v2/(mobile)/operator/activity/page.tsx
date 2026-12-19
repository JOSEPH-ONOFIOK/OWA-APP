"use client";

import { useV2Navigation } from "@/components/v2/navigation";
import { OperatorActivity } from "@/components/v2/screens/OperatorActivity";
import { useDemoState } from "@/components/v2/store";

export default function Page() {
  const { goTo } = useV2Navigation();
  const { validationRecords } = useDemoState();
  return <OperatorActivity records={validationRecords} onNavigate={goTo} />;
}
