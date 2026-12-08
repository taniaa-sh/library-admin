import SiteUrls from "@/utils/routs";
import { NextRequest, NextResponse } from "next/server";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const token = request.cookies.get("admin_access_token")?.value;
  const isLoggedIn = Boolean(token);

  const isAuthPage =
    pathname === "/auth" || pathname.startsWith("/auth/");

  const isLandingPage = pathname === "/";
  const isLogoutPage = pathname === SiteUrls.logout;

  if (isLandingPage) {
    return NextResponse.next();
  }

  if (isLogoutPage) {
    return NextResponse.next();
  }

  if (isAuthPage && isLoggedIn) {
    return NextResponse.redirect(
      new URL(SiteUrls.panel, request.url)
    );
  }

  if (!isAuthPage && !isLoggedIn) {
    return NextResponse.redirect(
      new URL(SiteUrls.logout, request.url)
    );
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|api|images|icons).*)",
  ],
};