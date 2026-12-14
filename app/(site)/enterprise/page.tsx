import { PerformMock } from "@/components/Mockups";
import { Buttons, Cta, Faq } from "@/components/ui";
import { commonFaq } from "@/content/pages";

export const metadata = { title: "Enterprise" };
const blocks = [["Built for complex teams", "Several call types, scorecards and roles can live side by side, with one view for leadership."], ["Localisation", "Practise and receive feedback in the language each market sells in."], ["Encryption and sign-in", "Data is encrypted in transit and at rest by the hosting providers. Single sign-on can be scoped with your identity provider."], ["Privacy by design", "Row-level security keeps organisations apart. Ask for our data processing addendum."], ["Integrations", "Import transcripts and recordings today; discuss custom connections during onboarding."], ["Guided implementation", "We can help write your first buyers and calibrate scorecards."], ["Separate environments", "Create an organisation per region or business unit."], ["Team reporting", "Scores by rep, skill and period, exportable to your BI tools."], ["CRM hand-off", "Keep a deal record beside its calls and export it for your CRM."]];

export default function Enterprise() {
  return (<>
    <section className="wrap grid items-center gap-12 py-20 lg:grid-cols-2"><div><h1 className="h1">Built for<br />enterprise</h1><p className="lead my-7 max-w-md">AI sales practice for large teams: shaped to your process, measured with evidence and ready to roll out in stages.</p><Buttons /></div><PerformMock /></section>
    <section className="border-t border-rule"><div className="wrap grid gap-px py-16 md:grid-cols-3">{blocks.map(([t, d]) => <div key={t} className="border border-rule p-6"><h2 className="h4 mb-4">{t}</h2><p className="copy">{d}</p></div>)}</div></section>
    <Faq items={commonFaq} /><Cta title={"Ready to try\nan AI roleplay?"} />
  </>);
}
