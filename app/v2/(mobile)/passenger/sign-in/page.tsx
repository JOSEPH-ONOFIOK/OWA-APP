"use client";

import { useV2Navigation } from "@/components/v2/navigation";
import { PassengerAuth } from "@/components/v2/screens/PassengerAuth";

export default function Page() {
  const { goTo, logout } = useV2Navigation();
  return <PassengerAuth onBack={logout} onComplete={() => goTo("passengerHome")} />;
}
