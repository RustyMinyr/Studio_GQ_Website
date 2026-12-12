import { NextRequest, NextResponse } from "next/server";
import { migrationFreezeResponse } from "@/lib/migration-mode";
import { contentSecurityPolicy } from "@/lib/security-headers";

/** Freeze every mutation on the old host throughout the final copy and cutover. */
export function proxy(request: NextRequest) {
  if (!request.nextUrl.pathname.startsWith("/api/")) {
    if (process.env.NODE_ENV !== "production") return NextResponse.next();
    // These pages render per request. Next reads this request header to nonce its scripts.
    const policy = contentSecurityPolicy(false, btoa(crypto.randomUUID()));
    const headers = new Headers(request.headers);
    headers.set("Content-Security-Policy", policy);
    const response = NextResponse.next({ request: { headers } });
    response.headers.set("Content-Security-Policy", policy);
    response.headers.set("Cache-Control", "private, no-store");
    return response;
  }
  if (!["GET", "HEAD", "OPTIONS"].includes(request.method)) {
    const frozen = migrationFreezeResponse();
    if (frozen) return frozen;
  }
  return NextResponse.next();
}

export const config = { matcher: ["/api/:path*", "/booking", "/crew/:path*"] };
