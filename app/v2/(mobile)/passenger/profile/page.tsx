"use client";

import { useV2Navigation } from "@/components/v2/navigation";
import { StudentProfile } from "@/components/v2/screens/StudentProfile";

export default function Page() {
  const { goTo, logout } = useV2Navigation();
  return <StudentProfile onNavigate={goTo} onLogout={logout} />;
}
