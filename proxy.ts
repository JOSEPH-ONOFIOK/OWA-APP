import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * Pre-launch lockdown: only the waitlist page is public.
 *
 * - "/waitlist" (the shareable URL) serves the static page from public/waitlist/index.html.
 * - "/" and every other page route (app, onboarding, admin, …) temporarily redirect there.
 *
 * To reopen the app, delete this file (or narrow the matcher below).
 */
export function proxy(request: NextRequest) {
  if (request.nextUrl.pathname === "/waitlist") {
    return NextResponse.rewrite(new URL("/waitlist/index.html", request.url));
  }
  return NextResponse.redirect(new URL("/waitlist", request.url));
}

export const config = {
  matcher: [
    // Everything except the waitlist's own files, Next build assets, and the
    // service worker / icons (so already-installed PWAs can still update).
    "/((?!waitlist/|_next/|sw\\.js|swe-worker|manifest\\.webmanifest|favicon\\.ico|icons/|icons\\.svg).*)",
  ],
};
