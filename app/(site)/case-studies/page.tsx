import Link from "next/link";
import { Cta, PageHero } from "@/components/ui";
import { scenarios } from "@/content/articles";

export const metadata = { title: "Customer scenarios" };
export default function Cases() {
  return (<><PageHero kicker="Customer scenarios" title="How teams can put practice to work" lead="Worked examples that show a problem, a plan and what to measure. They are illustrations, not accounts from real customers." />
    <section className="wrap grid gap-px bg-rule pb-px md:grid-cols-3">{scenarios.map((s) => <Link key={s.slug} href={`/case-studies/${s.slug}`} className="bg-ink py-6 pr-6 md:p-6"><p className="kicker">{s.role}</p><h2 className="h3 my-6 !text-xl">{s.who}</h2><p className="copy">{s.challenge}</p></Link>)}</section><Cta /></>);
}
