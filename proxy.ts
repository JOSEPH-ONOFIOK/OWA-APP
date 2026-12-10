import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * Pre-launch lockdown: only the waitlist page is public.
 *
 * - "/" serves the static waitlist page from public/waitlist/index.html.
 * - Every other page route (app, onboarding, admin, …) temporarily redirects to "/".
 *
 * To reopen the app, delete this file (or narrow the matcher below).
 */
export function proxy(request: NextRequest) {
  if (request.nextUrl.pathname === "/") {
    return NextResponse.rewrite(new URL("/waitlist/index.html", request.url));
  }
  return NextResponse.redirect(new URL("/", request.url));
}

export const config = {
  matcher: [
    // Everything except the waitlist's own files, Next build assets, and the
    // service worker / icons (so already-installed PWAs can still update).
    "/((?!waitlist/|_next/|sw\\.js|swe-worker|manifest\\.webmanifest|favicon\\.ico|icons/|icons\\.svg).*)",
  ],
};
