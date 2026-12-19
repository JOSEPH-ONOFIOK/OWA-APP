"use client";

import { useV2Navigation } from "@/components/v2/navigation";
import { OperatorMap } from "@/components/v2/screens/OperatorMap";

export default function Page() {
  const { goTo } = useV2Navigation();
  return <OperatorMap onNavigate={goTo} />;
}
