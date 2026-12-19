"use client";

import { usePathname } from "next/navigation";
import { motion } from "framer-motion";

/** Phone-width column. Keyed by path so each screen fades in and starts scrolled to the top. */
export default function MobileShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return (
    <div className="h-dvh w-full bg-slate-950 flex justify-center">
      <div key={pathname} className="w-full max-w-md h-full bg-white relative overflow-y-auto overflow-x-hidden shadow-2xl sm:border-x border-slate-800">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }} className="h-full">
          {children}
        </motion.div>
      </div>
    </div>
  );
}
