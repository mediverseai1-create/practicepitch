import LeadForm from "@/components/LeadForm";
export const metadata = { title: "Book a demo" };
export default function Demo() {
  return (<section className="wrap grid gap-12 py-20 lg:grid-cols-2"><div><p className="kicker mb-6">Book a demo</p><h1 className="h1">See it with your<br />own buyer</h1><p className="lead mt-6 max-w-md">Tell us what you sell and who you sell to. We will walk through a roleplay, a scorecard and a call review using your situation.</p>
    <ul className="mt-10 max-w-md">{["A buyer shaped like your customer", "Scoring against your criteria", "Plan and rollout questions"].map((x) => <li key={x} className="border-b border-rule py-4 text-sm text-muted">✓ {x}</li>)}</ul></div><LeadForm kind="demo" /></section>);
}
