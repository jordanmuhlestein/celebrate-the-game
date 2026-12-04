import { NextRequest, NextResponse } from "next/server";

// Defense in depth: an unprotected invited-fan preview must never expose
// any editor page or API, even if somebody guesses its URL.
export function proxy(request: NextRequest) {
  if (process.env.CTG_CONTRIBUTOR_PUBLIC_INTAKE_ONLY === "1") {
    return new NextResponse("Not Found", {
      status: 404,
      headers: {
        "Cache-Control": "private, no-store",
        "X-Robots-Tag": "noindex, nofollow",
        "X-Content-Type-Options": "nosniff",
      },
    });
  }
  return NextResponse.next();
}
export const config = { matcher: ["/admin/:path*", "/api/editor/:path*"] };
