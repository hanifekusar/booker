import { NextRequest, NextResponse } from "next/server";

const COOKIE_NAME = "booker_token";
const PROTECTED_PREFIXES = ["/account", "/wishlist", "/admin"];

export function proxy(request: NextRequest) {
  const isProtected = PROTECTED_PREFIXES.some((prefix) => request.nextUrl.pathname.startsWith(prefix));
  if (!isProtected) return NextResponse.next();

  const hasSession = request.cookies.has(COOKIE_NAME);
  if (!hasSession) {
    const loginUrl = new URL("/login", request.url);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/account/:path*", "/wishlist/:path*", "/admin/:path*"],
};
