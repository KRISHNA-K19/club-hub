import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(req: NextRequest) {
  const token = req.cookies.get("sb-access-token")?.value;
  if (!token) {
    return NextResponse.redirect(new URL("/auth/login", req.url));
  }

  // TODO: validate role using Supabase profile & enforce admin-only access
  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
