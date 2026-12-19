import type { Metadata } from "next";

export const metadata: Metadata = { title: "OWA campus transport", robots: { index: false } };

/** The "owa-v2" class opts these screens out of the global reset in globals.css. */
export default function V2Layout({ children }: { children: React.ReactNode }) {
  return <div className="owa-v2">{children}</div>;
}
