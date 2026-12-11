import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * Serves the static waitlist page at the shareable URL "/waitlist"
 * (from public/waitlist/index.html). Every other route is open as normal.
 *
 * To lock the site down to the waitlist again, redirect non-waitlist
 * paths here and widen the matcher.
 */
export function proxy(request: NextRequest) {
  return NextResponse.rewrite(new URL("/waitlist/index.html", request.url));
}

export const config = {
  matcher: ["/waitlist"],
};
