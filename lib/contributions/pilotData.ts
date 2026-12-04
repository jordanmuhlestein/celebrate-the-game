/**
 * Synthetic samples only. Never import this module into production moderation code.
 * Private pilot prototypes must not read or write production content.
 */
export type ContributionKind = "story" | "photo" | "correction";
export type SubmissionStatus = "Needs review" | "Needs information" | "Ready for review";
export interface PilotSubmission {
  id: string;
  kind: ContributionKind;
  school: string;
  title: string;
  detail: string;
  status: SubmissionStatus;
  source: string;
  rights?: "Complete" | "Needs clarification";
}

export const pilotSubmissions: PilotSubmission[] = [
  {
    id: "CTG-DEMO-001",
    kind: "correction",
    school: "Utah",
    title: "Historical colors clarification",
    detail: "A sample contributor has supplied a source supporting a proposed correction.",
    status: "Ready for review",
    source: "Sample institutional history link",
  },
  {
    id: "CTG-DEMO-002",
    kind: "photo",
    school: "BYU",
    title: "Cougar Walk photographs",
    detail: "Six fictional images offered for an Experience gallery.",
    status: "Needs review",
    source: "Sample photographer statement",
    rights: "Needs clarification",
  },
  {
    id: "CTG-DEMO-003",
    kind: "story",
    school: "Boise State",
    title: "A game-day tradition",
    detail: "A simulated firsthand recollection awaiting independent corroboration.",
    status: "Needs information",
    source: "Firsthand memory, unverified",
  },
];
