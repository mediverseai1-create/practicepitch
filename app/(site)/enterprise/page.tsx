import { PerformMock } from "@/components/Mockups";
import { Buttons, Cta, Faq } from "@/components/ui";
import { commonFaq } from "@/content/pages";

export const metadata = { title: "Enterprise" };
const blocks = [["Built for complex organizations", "Run multiple call types, scorecards and roles side by side, with one view for leadership."], ["Every market, one standard", "The AI simulates buyers and returns feedback in the language each market sells in."], ["Encrypted by design", "Data is encrypted in transit and at rest by our infrastructure providers."], ["Strict separation", "Database row-level security keeps every organization isolated."], ["Works with your systems", "Ingest transcripts and recordings from your meeting and dialer tools."], ["AI-built buyers", "Turn account research into a simulated decision-maker in seconds."], ["Regional structure", "Create a separate organization for each region or business unit."], ["Decision-grade reporting", "Compare scores by rep, skill and period, and export them to your BI tools."], ["Deal intelligence", "AI exposes risks and unknowns on each deal and recommends the next step."]];

export default function Enterprise() {
  return (<>
    <section className="wrap grid items-center gap-12 py-20 lg:grid-cols-2"><div><h1 className="h1">Built for<br />enterprise</h1><p className="lead my-7 max-w-md">The AI performance layer for revenue organizations: it applies your process to every conversation, measures with evidence and directs coaching where revenue is at risk.</p><Buttons /></div><PerformMock /></section>
    <section className="border-t border-rule"><div className="wrap grid gap-px py-16 md:grid-cols-3">{blocks.map(([t, d]) => <div key={t} className="border border-rule p-6"><h2 className="h4 mb-4">{t}</h2><p className="copy">{d}</p></div>)}</div></section>
    <Faq items={commonFaq} /><Cta title={"Put AI to work\non your pipeline."} />
  </>);
}
