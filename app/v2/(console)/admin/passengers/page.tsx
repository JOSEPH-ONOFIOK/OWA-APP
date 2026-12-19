"use client";

import { useV2Navigation } from "@/components/v2/navigation";
import { AdminStudents } from "@/components/v2/screens/AdminStudents";

export default function Page() {
  const { goToAdmin, logout } = useV2Navigation();
  return <AdminStudents onNavigate={goToAdmin} onLogout={logout} />;
}
