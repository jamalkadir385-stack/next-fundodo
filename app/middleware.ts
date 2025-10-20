// middleware.ts
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(req: NextRequest) {
  const token = req.cookies.get("authToken"); // مثال، تخزن التوكن بعد login/signup

  const { pathname } = req.nextUrl;

  // الصفحات اللي عايزة حماية
  if (pathname.startsWith("/welcome")) {
    if (!token) {
      // مش مسجل دخول → redirect ل signin
      return NextResponse.redirect(new URL("/signin", req.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/welcome/:path*"], // يطبق الميدل وير بس على صفحات welcome
};
