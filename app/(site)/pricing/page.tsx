import Link from "next/link";
import { Cta, Faq } from "@/components/ui";
import { comparison, planBullets, PLANS, type PlanId } from "@/lib/plans";

export const metadata = { title: "Pricing" };
const faq = [
  ["How does pricing work?", "Start free. Paid plans are monthly subscriptions per organisation, bought through a secure Stripe payment link. Paid access is switched on once payment has been verified."],
  ["What do larger teams get?", "Custom limits, onboarding help and an agreed data processing addendum. Ask for them when you book a demo."],
  ["Do you offer discounts?", "Ask us about annual billing, early-stage companies and non-profits."],
  ["What is the difference between the paid plans?", "Starter covers AI roleplay and coaching. Plus adds review of real calls and follow-up drafts. Pro adds deals, deal coaching and higher limits."],
] as const;

export default function Pricing() {
  return (<>
    <section className="wrap pt-20"><p className="kicker mb-6">Pricing</p><h1 className="h1 max-w-4xl">Plans that fit where your team is today</h1>
      <div className="mt-14 grid border border-rule md:grid-cols-2 xl:grid-cols-4">{(Object.keys(PLANS) as PlanId[]).map((id) => (
        <div key={id} className={`flex flex-col border-b border-rule p-7 md:border-b-0 md:border-r md:last:border-r-0 ${id === "plus" ? "outline outline-1 outline-bone" : ""}`}>
          <div className="mb-8 flex items-center justify-between gap-2"><h2 className="text-2xl tracking-tighter">{PLANS[id].name}</h2>{id === "plus" && <span className="tag !bg-bone !text-ink">Recommended</span>}</div>
          <p className="-mt-4 mb-8 font-mono text-4xl tracking-tighter">${PLANS[id].price}<span className="text-xs tracking-normal text-muted"> / month</span></p>
          <ul className="mb-10 space-y-3 text-[13px] text-muted">{planBullets[id].map((b) => <li key={b}>✓&ensp;{b}</li>)}</ul>
          {id === "free" ? <Link href="/signup" className="btn-line mt-auto !justify-between">Try a free roleplay <span>↗</span></Link>
            : <div className="mt-auto space-y-2"><Link href={`/app/billing?plan=${id}`} className="btn-solid w-full !justify-between">Choose {PLANS[id].name} <span>↗</span></Link><Link href="/book-a-demo" className="btn-line w-full">Book a demo</Link></div>}
        </div>))}</div>
    </section>
    <section className="wrap py-16"><h2 className="h2 mb-8">Compare every feature</h2><div className="overflow-x-auto">
      <table className="table min-w-[640px]"><thead><tr><th>Feature</th><th>Free</th><th>Starter</th><th>Plus</th><th>Pro</th></tr></thead>
        {comparison.map(([group, rows]) => <tbody key={group}><tr><td colSpan={5} className="!pt-8 font-mono uppercase !text-paper">{group}</td></tr>
          {rows.map(([name, ...cells]) => <tr key={name}><td>{name}</td>{cells.map((c, i) => <td key={i}>{c === true ? <span aria-label="Included">✓</span> : c === false ? <span aria-label="Not included">–</span> : c}</td>)}</tr>)}</tbody>)}
      </table></div></section>
    <Faq items={faq} /><Cta />
  </>);
}
