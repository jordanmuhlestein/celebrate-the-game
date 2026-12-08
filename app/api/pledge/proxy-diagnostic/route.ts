import { NextRequest, NextResponse } from "next/server";
import {
  inspectPledgeProxyBoundary,
  pledgeProxyDiagnosticEnabled,
} from "@/lib/pledge/proxy-boundary.mjs";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const responseHeaders = {
  "Cache-Control": "private, no-store, max-age=0",
  "X-Robots-Tag": "noindex, nofollow",
  "X-Content-Type-Options": "nosniff",
};

/**
 * Temporarily opt-in for a Vercel preview or unlaunched production canary.
 * Reports booleans only; has no database connection and cannot record pledges.
 */
function diagnostic(request: NextRequest) {
  if (!pledgeProxyDiagnosticEnabled(process.env)) {
    return new NextResponse(null, { status: 404, headers: responseHeaders });
  }
  return NextResponse.json(
    { checks: inspectPledgeProxyBoundary(request.headers, request.nextUrl.protocol) },
    { headers: responseHeaders },
  );
}

export function GET(request: NextRequest) {
  return diagnostic(request);
}

export function POST(request: NextRequest) {
  // Empty-body request only. POST allows testing that the browser supplied
  // a genuine Origin header, but neither reads nor changes stored data.
  return diagnostic(request);
}
