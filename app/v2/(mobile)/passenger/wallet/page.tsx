"use client";

import { useV2Navigation } from "@/components/v2/navigation";
import { FundWallet } from "@/components/v2/screens/FundWallet";
import { fundWallet, useDemoState } from "@/components/v2/store";

export default function Page() {
  const { goTo } = useV2Navigation();
  const { balance } = useDemoState();
  return <FundWallet balance={balance} onBack={() => goTo("passengerHome")} onFundComplete={fundWallet} />;
}
