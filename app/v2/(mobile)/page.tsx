"use client";

import { useRouter } from "next/navigation";
import { SplashScreen } from "@/components/v2/screens/SplashScreen";

export default function Page() {
  const router = useRouter();
  return <SplashScreen onSelectRole={(role) => router.push(`/v2/${role}/sign-in`)} />;
}
