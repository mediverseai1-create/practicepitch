export type PlanId = "free" | "starter" | "plus" | "pro";
export const PLANS = {
  free: { name: "Free", price: 0, roleplays: 10, calls: 0, scout: 10, customBuyers: 0, perform: false, deals: false },
  starter: { name: "Starter", price: 47, roleplays: 200, calls: 0, scout: 200, customBuyers: 50, perform: false, deals: false },
  plus: { name: "Plus", price: 57, roleplays: 350, calls: 75, scout: 350, customBuyers: 100, perform: true, deals: false },
  pro: { name: "Pro", price: 97, roleplays: 600, calls: 250, scout: 600, customBuyers: 250, perform: true, deals: true },
} as const;

export function paymentLink(plan: PlanId) {
  return { free: undefined, starter: process.env.NEXT_PUBLIC_PAYMENT_LINK_STARTER, plus: process.env.NEXT_PUBLIC_PAYMENT_LINK_PLUS, pro: process.env.NEXT_PUBLIC_PAYMENT_LINK_PRO }[plan];
}

export const planBullets: Record<PlanId, string[]> = {
  free: ["6 built-in AI buyers", "Example scorecards", "10 roleplays a month", "10 Scout questions a month"],
  starter: ["AI sales roleplays", "Custom buyer builder", "Custom AI scorecards", "AI coaching on every attempt", "Assignments", "CSV export", "Ask Scout", "200 roleplays a month"],
  plus: ["Everything in Starter", "Real call scoring", "Transcript and audio upload", "Call summaries", "Follow-up drafts", "350 roleplays a month", "75 call reviews a month"],
  pro: ["Everything in Plus", "Deal records and pipeline", "AI deal coaching", "600 roleplays a month", "250 call reviews a month", "250 custom buyers"],
};

type Cell = boolean | string;
export const comparison: [string, [string, Cell, Cell, Cell, Cell][]][] = [
  ["Practice", [["AI roleplays per month", "10", "200", "350", "600"], ["Built-in buyers", true, true, true, true], ["Voice input and playback", true, true, true, true], ["Custom AI buyers", false, "50", "100", "250"], ["Buyers generated from notes", false, true, true, true]]],
  ["Coaching", [["Example scorecards", true, true, true, true], ["Custom scorecards", false, true, true, true], ["Assignments", false, true, true, true], ["Leaderboard", true, true, true, true]]],
  ["Reporting", [["Analytics dashboard", true, true, true, true], ["CSV export", false, true, true, true]]],
  ["Real calls", [["Call reviews per month", false, false, "75", "250"], ["Audio transcription", false, false, true, true], ["Follow-up drafts", false, false, true, true]]],
  ["Deals", [["Deal records", false, false, false, true], ["AI deal coaching", false, false, false, true]]],
  ["Scout Activate", [["Questions per month", "10", "200", "350", "600"], ["Creation assist", false, true, true, true]]],
];
