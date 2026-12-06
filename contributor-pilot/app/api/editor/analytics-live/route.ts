import { NextRequest } from "next/server";
import { PublicError, requireFounder, responseError, noStore } from "../../../../lib/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Only the known PUBLIC CTG site is queried. The editor project and any previews
// must never become analytics sources, even if env variables are misconfigured.
const PUBLIC_PROJECT_ID = "prj_6U5iRD68HcGryspko4wRPi7xMSJI";
const TEAM_ID = "team_ms56ZSR9UUfOlgl5ckG1dTP2";
const VERCEL_API = "https://api.vercel.com/v1/query/web-analytics/visits/";
type MetricRow = Record<string, unknown>;

function positiveCount(value: unknown): number {
  if (typeof value !== "number" || !Number.isSafeInteger(value) || value < 0)
    throw new PublicError(502, "The analytics provider returned invalid data.");
  return value;
}
function record(value: unknown): MetricRow {
  if (!value || typeof value !== "object" || Array.isArray(value))
    throw new PublicError(502, "The analytics provider returned invalid data.");
  return value as MetricRow;
}
function rows(payload: unknown): MetricRow[] {
  const data = record(payload).data;
  if (!Array.isArray(data) || data.some(row => !row || typeof row !== "object" || Array.isArray(row)))
    throw new PublicError(502, "The analytics provider returned invalid data.");
  return data as MetricRow[];
}
function counts(payload: unknown) {
  const data = record(record(payload).data);
  return { visitors: positiveCount(data.visitors), pageviews: positiveCount(data.pageviews) };
}
function friendlyName(slug: string) {
  const special: Record<string, string> = {
    byu: "BYU", ucf: "UCF", ucla: "UCLA", usc: "USC", lsu: "LSU",
    tcu: "TCU", smu: "SMU", uab: "UAB", utsa: "UTSA", ecu: "ECU",
    ohio: "Ohio", "ohio-state": "Ohio State", "iowa-state": "Iowa State",
    "new-mexico-state": "New Mexico State", "miami-oh": "Miami (Ohio)",
  };
  if (special[slug]) return special[slug];
  return slug.split("-").filter(Boolean).map(w => w.length < 2 ? w.toUpperCase() : w[0].toUpperCase() + w.slice(1)).join(" ");
}
function ranking(source: MetricRow[], category: "schools" | "rivalries" | "experiences") {
  const prefix = "/" + category + "/";
  return source.flatMap(row => {
    const path = row.requestPath;
    if (typeof path !== "string" || !path.startsWith(prefix) ||
        !/^\/[a-z0-9/-]+$/.test(path) || path === "/Others") return [];
    const slug = path.slice(prefix.length);
    if (!slug || slug.includes("/") || slug.length > 180) return [];
    const views = positiveCount(row.pageviews);
    return views > 0 ? [{name: friendlyName(slug), views}] : [];
  }).sort((a,b) => b.views - a.views).slice(0, 8);
}
function shares(source: MetricRow[], field: "deviceType" | "referrerHostname" | "country", pageviews: number) {
  return source.flatMap(row => {
    const raw = row[field];
    if (typeof raw !== "string" || raw.length > 180) return [];
    const views = positiveCount(row.pageviews);
    if (!views) return [];
    const name = field === "referrerHostname" && !raw ? "No referrer provided" :
      field === "deviceType" ? friendlyName(raw) :
      field === "country" ? (raw || "Unknown country") : raw;
    return [{ name, share: pageviews ? Math.round(views / pageviews * 100) : 0 }];
  }).slice(0, 12);
}
async function queryAnalytics(
  token: string, endpoint: "count" | "aggregate",
  since: string, until: string, extra: Record<string,string> = {},
): Promise<unknown> {
  const url = new URL(VERCEL_API + endpoint);
  url.searchParams.set("projectId", PUBLIC_PROJECT_ID);
  url.searchParams.set("teamId", TEAM_ID);
  url.searchParams.set("since", since);
  url.searchParams.set("until", until);
  for (const [key,value] of Object.entries(extra)) url.searchParams.set(key,value);
  let result: Response;
  try {
    result = await fetch(url, {
      method: "GET", headers: { Authorization: "Bearer " + token, Accept: "application/json" },
      cache: "no-store", signal: AbortSignal.timeout(10000),
    });
  } catch {
    throw new PublicError(502, "Vercel Web Analytics could not be reached.");
  }
  if (!result.ok) throw new PublicError(502, "Vercel Web Analytics is unavailable or access is not authorized.");
  try { return await result.json(); }
  catch { throw new PublicError(502, "The analytics provider returned invalid data."); }
}
export async function GET(req: NextRequest) {
  try {
    // Authenticate and allowlist Google founder before reading env credentials
    // or making any provider request. A Vercel SSO prompt is not sufficient.
    await requireFounder(req);
    const requested = new URL(req.url).searchParams.get("days");
    if (requested !== "7" && requested !== "30" && requested !== null)
      throw new PublicError(400, "The free analytics history supports 7 or 30 days.");
    const days = requested === "7" ? 7 : 30;
    const token = process.env.CTG_VERCEL_WEB_ANALYTICS_TOKEN;
    if (!token) throw new PublicError(503, "Real analytics is not connected yet. Configure the private Vercel API token.");

    const now = new Date();
    // Vercel's count endpoint truncates "until" to the start of its UTC day.
    // Use complete UTC calendar days, including today, so the current day's
    // page views are not silently omitted from the summary cards.
    const todayStartUTC = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
    const since = new Date(todayStartUTC - (days - 1) * 86400_000).toISOString();
    const until = new Date(todayStartUTC + 86400_000).toISOString();
    const [totalRaw,schoolsRaw,experiencesRaw,trendRaw,pathsRaw,refsRaw,devicesRaw,countriesRaw] = await Promise.all([
      queryAnalytics(token,"count",since,until),
      queryAnalytics(token,"count",since,until,{filter:"startswith(requestPath, '/schools/')"}),
      queryAnalytics(token,"count",since,until,{filter:"startswith(requestPath, '/experiences/')"}),
      queryAnalytics(token,"aggregate",since,until,{by:"day",limit:"35"}),
      queryAnalytics(token,"aggregate",since,until,{by:"requestPath",limit:"100"}),
      queryAnalytics(token,"aggregate",since,until,{by:"referrerHostname",limit:"30"}),
      queryAnalytics(token,"aggregate",since,until,{by:"deviceType",limit:"20"}),
      queryAnalytics(token,"aggregate",since,until,{by:"country",limit:"20"}),
    ]);
    const total = counts(totalRaw);
    const schoolPages = counts(schoolsRaw);
    const experiencePages = counts(experiencesRaw);
    const paths = rows(pathsRaw);
    const daily = rows(trendRaw).map(row => ({
      timestamp: String(row.timestamp || ""),
      pageviews: positiveCount(row.pageviews),
    })).filter(row => {
      const time = Date.parse(row.timestamp);
      // Aggregate includes the future UTC boundary as an empty bucket.
      return Number.isFinite(time) && time <= todayStartUTC;
    }).sort((a,b) => a.timestamp.localeCompare(b.timestamp));
    const response = {
      source: "vercel" as const,
      notice: "REAL DATA · Aggregated Vercel Web Analytics for the public website. Available reporting history: up to 30 days.",
      days,
      fetchedAt: now.toISOString(),
      summary: [
        {label:"Visitors", value:total.visitors, change:"Measured by Vercel"},
        {label:"Page views", value:total.pageviews, change:"Measured by Vercel"},
        {label:"School-related page views", value:schoolPages.pageviews, change:"Includes school subpages"},
        {label:"Experience page views", value:experiencePages.pageviews, change:"Article traffic"},
      ],
      traffic: daily.map(row => row.pageviews),
      schools: ranking(paths,"schools"),
      rivalries: ranking(paths,"rivalries"),
      experiences: ranking(paths,"experiences"),
      channels: shares(rows(refsRaw),"referrerHostname",total.pageviews),
      devices: shares(rows(devicesRaw),"deviceType",total.pageviews),
      geography: shares(rows(countriesRaw),"country",total.pageviews),
    };
    return Response.json(response,{headers:noStore});
  } catch (error) {
    return responseError(error);
  }
}
