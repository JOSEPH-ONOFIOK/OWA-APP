"use client";

import { useV2Navigation } from "@/components/v2/navigation";
import { AdminAnalytics } from "@/components/v2/screens/AdminAnalytics";

export default function Page() {
  const { goToAdmin, logout } = useV2Navigation();
  return <AdminAnalytics onNavigate={goToAdmin} onLogout={logout} />;
}
