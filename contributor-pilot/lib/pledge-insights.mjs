/**
 * Privacy-minimizing founder-only Pledge Insights projection.
 * Pure module: no network, database client, environment variables or secrets.
 *
 * Only synthetic data may be supplied until a separately reviewed,
 * founder-authorized production read-only data source is connected.
 */
const dayMs = 86400000;
const utcDate = date => new Date(date).toISOString().slice(0, 10);
const safeRows = list => Array.isArray(list) ? list : [];
const validDate = date => typeof date === "string" && Number.isFinite(Date.parse(date));

export function buildPledgeInsights({ pledges = [], favoriteSchools = [], names = [], asOf } = {}) {
  const now = new Date(asOf ?? Date.now());
  if (!Number.isFinite(now.getTime())) throw new Error("Invalid report timestamp");
  // UTC calendar-day boundaries are shared by the graphic and CSV export.
  const dayEnd = Date.parse(utcDate(now) + "T00:00:00.000Z") + dayMs;
  const since = n => dayEnd - n * dayMs;

  const valid = new Map();
  for (const item of safeRows(pledges)) {
    if (!item || typeof item.receipt_hash !== "string" ||
        !/^[a-f0-9]{64}$/.test(item.receipt_hash) || !validDate(item.created_at)) continue;
    const ms = Date.parse(item.created_at);
    if (ms > now.getTime()) continue;
    if (!valid.has(item.receipt_hash)) valid.set(item.receipt_hash, { ms, day: utcDate(ms) });
  }
  const active = [...valid.values()];
  const last = n => active.filter(v => v.ms >= since(n)).length;
  const daily = Array.from({ length: 30 }, (_, i) => {
    const date = utcDate(since(30 - i));
    return { date, count: active.filter(v => v.day === date).length };
  });

  const teamCounts = new Map();
  const pledgesWithTeams = new Set();
  const selections = new Set();
  for (const item of safeRows(favoriteSchools)) {
    if (!valid.has(item?.receipt_hash) ||
        typeof item.school_slug !== "string" ||
        !/^[a-z0-9][-a-z0-9()]{0,127}$/.test(item.school_slug)) continue;
    const key = item.receipt_hash + ":" + item.school_slug;
    if (selections.has(key)) continue;
    selections.add(key);
    pledgesWithTeams.add(item.receipt_hash);
    teamCounts.set(item.school_slug, (teamCounts.get(item.school_slug) ?? 0) + 1);
  }
  const topSchools = [...teamCounts].map(([slug, count]) => ({ slug, count }))
    .sort((a,b) => b.count - a.count || a.slug.localeCompare(b.slug))
    .slice(0,12);

  // Crucially, joined favorites are NOT returned alongside private names.
  // The hash joins are never carried into the client-facing projection.
  const named = new Map();
  for (const item of safeRows(names)) {
    const record = valid.get(item?.receipt_hash);
    if (!record || typeof item.display_name !== "string") continue;
    const clean = item.display_name.trim();
    if (!clean || [...clean].length > 80 || /[\p{Cc}\p{Cf}<>]/u.test(clean)) continue;
    named.set(item.receipt_hash, { name: clean, pledgedAt: new Date(record.ms).toISOString() });
  }
  const namedParticipants = [...named.values()]
    .sort((a,b) => b.pledgedAt.localeCompare(a.pledgedAt) || a.name.localeCompare(b.name))
    .slice(0,100);

  return {
    asOf: now.toISOString(),
    timezone: "UTC",
    total: active.length,
    last7Days: last(7),
    last30Days: last(30),
    representedSchools: teamCounts.size,
    pledgesWithFavoriteSchools: pledgesWithTeams.size,
    privateNamesCount: named.size,
    daily,
    topSchools,
    namedParticipants,
  };
}

/** Aggregated export only. Excludes names, receipts, raw identities and IPs. */
export function exportPledgeInsightsCsv(report) {
  const lines = [
    ["type","label","count"],
    ["summary","total",String(report.total)],
    ["summary","last_7_days",String(report.last7Days)],
    ["summary","last_30_days",String(report.last30Days)],
    ["summary","schools_represented",String(report.representedSchools)],
    ["summary","pledges_with_favorites",String(report.pledgesWithFavoriteSchools)],
    ...report.daily.map(x => ["daily",x.date,String(x.count)]),
    ...report.topSchools.map(x => ["school",x.slug,String(x.count)]),
  ];
  const csvCell = value => '"' + String(value).replace(/"/g,'""') + '"';
  return lines.map(row => row.map(csvCell).join(",")).join("\r\n") + "\r\n";
}
