"use client";

import { useV2Navigation } from "@/components/v2/navigation";
import { OperatorScan } from "@/components/v2/screens/OperatorScan";
import { recordValidation, useDemoState } from "@/components/v2/store";

export default function Page() {
  const { goTo } = useV2Navigation();
  const { tickets } = useDemoState();
  return <OperatorScan tickets={tickets} onNavigate={goTo} onRecord={recordValidation} />;
}
