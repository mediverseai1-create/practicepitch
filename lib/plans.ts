export type PlanId = "free" | "practice" | "perform";
export const PLANS = {
  free: { name: "Free", roleplays: 10, calls: 0, scout: 10, customBuyers: 0, perform: false },
  practice: { name: "Practice", roleplays: 200, calls: 0, scout: 200, customBuyers: 50, perform: false },
  perform: { name: "Perform", roleplays: 500, calls: 200, scout: 500, customBuyers: 200, perform: true },
} as const;

export function paymentLink(plan: PlanId) {
  return plan === "practice" ? process.env.NEXT_PUBLIC_PAYMENT_LINK_PRACTICE : plan === "perform" ? process.env.NEXT_PUBLIC_PAYMENT_LINK_PERFORM : undefined;
}

export const planBullets: Record<PlanId, string[]> = {
  free: ["6 built-in AI buyers", "Example scorecards", "10 roleplays a month", "10 Scout questions a month"],
  practice: ["AI sales roleplays", "Custom buyer builder", "Custom AI scorecards", "AI coaching on every attempt", "Assignments", "Reporting and CSV export", "Ask Scout", "200 roleplays a month"],
  perform: ["Everything in Practice", "Real call scoring", "Transcript and audio upload", "Call summaries", "Follow-up drafts", "Deal coaching", "500 roleplays a month", "200 call reviews a month"],
};

type Cell = boolean | string;
export const comparison: [string, [string, Cell, Cell, Cell][]][] = [
  ["Practice", [["AI roleplays per month", "10", "200", "500"], ["Built-in buyers", true, true, true], ["Voice input and playback", true, true, true], ["Custom AI buyers", false, "50", "200"], ["Buyers generated from notes", false, true, true]]],
  ["Coaching", [["Example scorecards", true, true, true], ["Custom scorecards", false, true, true], ["Assignments", false, true, true], ["Leaderboard", true, true, true]]],
  ["Reporting", [["Analytics dashboard", true, true, true], ["CSV export", false, true, true]]],
  ["Perform", [["Real call scoring", false, false, true], ["Audio transcription", false, false, true], ["Follow-up drafts", false, false, true], ["Deals and deal coaching", false, false, true]]],
  ["Scout Activate", [["Questions per month", "10", "200", "500"], ["Creation assist", false, true, true]]],
];
