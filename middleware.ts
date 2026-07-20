import { NextRequest, NextResponse } from "next/server";

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Route guard for the "Kenapa Pakai Website Ini?" page.
  // When the site is NOT paid (NEXT_PUBLIC_IS_PAID !== "true"), this route
  // redirects to the homepage — enforced at the route level, not just by
  // hiding the nav link.
  if (pathname.startsWith("/kenapa-website")) {
    if (process.env.NEXT_PUBLIC_IS_PAID !== "true") {
      const url = req.nextUrl.clone();
      url.pathname = "/";
      return NextResponse.redirect(url);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/kenapa-website/:path*"],
};
