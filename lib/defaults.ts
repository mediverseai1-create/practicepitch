export type Criterion = { name: string; description: string; weight: number };
export type BuyerSpec = { key: string; name: string; title: string; company: string; call_type: string; difficulty: string; brief: string; opening: string };

const b = (key: string, name: string, title: string, company: string, call_type: string, difficulty: string, opening: string, brief: string): BuyerSpec => ({ key, name, title, company, call_type, difficulty, opening, brief });
export const BUILTIN_BUYERS: BuyerSpec[] = [
  b("dana", "Dana Ruiz", "VP Sales", "a 200 person software company", "Cold call", "Hard", "This is Dana. Who's calling?", "Busy and guarded. Gets many sales calls. Cares about rep ramp time but will not say so unless asked a sharp question."),
  b("marcus", "Marcus Lee", "Operations Director", "a regional freight firm", "Discovery", "Medium", "Hi, Marcus here. I've got about twenty minutes.", "Practical and polite. Current process is manual spreadsheets. Sceptical of anything that needs long training."),
  b("ines", "Ines Park", "Finance Lead", "a growing agency", "Objection handling", "Hard", "I've seen the proposal. Honestly, it's more than we planned to spend.", "Price focused. A cheaper competitor is quoting. Will move if value is tied to measurable savings."),
  b("tom", "Tom Adler", "Head of Support", "an online retailer", "Renewal", "Medium", "Before we talk renewal, we had a few problems this year.", "Frustrated by two incidents. Wants acknowledgement and a plan before any discussion of price."),
  b("asha", "Asha Nair", "IT Manager", "a financial advisory", "Demo", "Medium", "Show me, but security questions come first for us.", "Detail minded. Asks about data handling and permissions. Dislikes vague answers."),
  b("leo", "Leo Grant", "Founder", "a ten person start-up", "Cold call", "Easy", "Hey, Leo speaking. What can I do for you?", "Friendly and curious, short on budget, decides quickly if the problem is real."),
];

export const BUILTIN_SCORECARDS: { key: string; name: string; criteria: Criterion[] }[] = [
  { key: "cold", name: "Cold call basics", criteria: [{ name: "Permission-based opener", description: "Acknowledged the interruption and asked for time.", weight: 2 }, { name: "Relevant reason for calling", description: "Linked the call to the buyer's role or situation.", weight: 2 }, { name: "Asked an open question", description: "Invited the buyer to describe their situation.", weight: 2 }, { name: "Handled pushback", description: "Acknowledged and explored an objection without arguing.", weight: 2 }, { name: "Agreed a next step", description: "Proposed a specific time or action.", weight: 3 }] },
  { key: "discovery", name: "Discovery", criteria: [{ name: "Surfaced a business problem", description: "Uncovered a concrete problem.", weight: 3 }, { name: "Quantified the impact", description: "Explored cost, time or risk in numbers.", weight: 3 }, { name: "Identified decision process", description: "Asked who decides and how.", weight: 2 }, { name: "Listened and followed up", description: "Built on the buyer's answers.", weight: 2 }, { name: "Secured next step", description: "Agreed a clear follow-up.", weight: 2 }] },
  { key: "objection", name: "Objection handling", criteria: [{ name: "Acknowledged concern", description: "Showed the concern was heard.", weight: 2 }, { name: "Found the root cause", description: "Asked what sits behind the objection.", weight: 3 }, { name: "Answered with evidence", description: "Responded specifically and truthfully.", weight: 3 }, { name: "Confirmed resolution", description: "Checked whether the answer settled it.", weight: 2 }] },
];
export const LANGUAGES = ["English", "Spanish", "French", "German", "Portuguese", "Italian", "Dutch", "Hindi", "Japanese", "Arabic"];
export const STAGES = ["Discovery", "Evaluation", "Proposal", "Negotiation", "Won", "Lost"];
