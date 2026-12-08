import { buildPledgeInsights } from "./pledge-insights.mjs";

/** Fictional example only. Never imported into production reporting. */
export function samplePledgeInsights(asOf = new Date()) {
  const anchor = new Date(asOf);
  const receipt = n => String(n).padStart(64,"0");
  const previous = days => new Date(anchor.getTime() - days * 86400000).toISOString();
  const pledges = [
    {receipt_hash:receipt(1),created_at:previous(0)},
    {receipt_hash:receipt(2),created_at:previous(1)},
    {receipt_hash:receipt(3),created_at:previous(2)},
    {receipt_hash:receipt(4),created_at:previous(4)},
    {receipt_hash:receipt(5),created_at:previous(9)},
    {receipt_hash:receipt(6),created_at:previous(17)},
    {receipt_hash:receipt(7),created_at:previous(27)},
    {receipt_hash:receipt(8),created_at:previous(55)},
  ];
  const favoriteSchools = [
    [1,"duke"],[1,"byu"],[2,"ohio-state"],[3,"byu"],[4,"utah"],
    [5,"boise-state"],[7,"duke"],[8,"notre-dame"]
  ].map(([index, school_slug]) => ({receipt_hash:receipt(index),school_slug}));
  const names = [
    {receipt_hash:receipt(1),display_name:"Alex Example"},
    {receipt_hash:receipt(3),display_name:"Taylor Example"},
    {receipt_hash:receipt(6),display_name:"Morgan Example"},
  ];
  return { ...buildPledgeInsights({pledges,favoriteSchools,names,asOf:anchor}),
    source: "fictional-preview",
    notice: "DESIGN PREVIEW ONLY — All pledge counts and names are fictional. No live Supabase data.",
  };
}
