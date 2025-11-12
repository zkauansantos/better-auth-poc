import { NextRequest, NextResponse } from "next/server";
import { auth } from "./lib/auth";

export const runtime = 'nodejs'; 

export async function middleware(request: NextRequest) {
  const session = await auth.api.getSession(request);

  if (!session) {
    return NextResponse.redirect(new URL("/sign-in", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*"], // Protect all dashboard routes
};
