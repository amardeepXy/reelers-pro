import { getSessionCookie } from "better-auth/cookies";
import { NextRequest, NextResponse } from "next/server";

const PROTECTED_ROUTE = ["/"];
const AUTH_ROUTE = ["/login", "/signup"];

export function proxy(request: NextRequest) {
  const sessinCookie = getSessionCookie(request);
  const { pathname } = request.nextUrl;

  const isProtectedRoute = PROTECTED_ROUTE.some((path) => {
    pathname.startsWith(path);
  });

  const isAuthRoute = AUTH_ROUTE.includes(pathname);

  if (!sessinCookie && isProtectedRoute)
    return NextResponse.redirect(new URL("/login", request.url));

  if (sessinCookie && isAuthRoute)
    return NextResponse.redirect(new URL("/", request.url));

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/profile/:path*",
    "/((?!api|_next/static|_next/image|favicon.ico).*)",
  ],
};
