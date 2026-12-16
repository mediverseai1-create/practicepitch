import Link from "next/link";
import { notFound } from "next/navigation";
import Tabs from "@/components/Tabs";
import { ActivateMock, PerformMock, PracticeMock } from "@/components/Mockups";
import { Buttons, Cta, Faq, PageHero } from "@/components/ui";
import { products } from "@/content/pages";

type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(products).map((slug) => ({ slug }));
export async function generateMetadata({ params }: P) { const p = products[(await params).slug]; return { title: p?.kicker, description: p?.lead }; }

const stats = [["0-100", "weighted score on every reviewed conversation."], ["1", "shared scorecard standard for practice and live calls."], ["24/7", "AI simulation capacity, with no manager hours required."]];
const links = [["Coaching", "How to write a scorecard reps will trust.", "/blog/writing-scorecards"], ["Playbook", "Cold call openers that earn thirty more seconds.", "/blog/cold-call-openers"], ["Enablement", "A four week practice plan for new reps.", "/blog/new-rep-ramp"]];

export default async function Product({ params }: P) {
  const { slug } = await params, p = products[slug];
  if (!p) notFound();
  const mock = slug === "perform" ? <PerformMock /> : slug === "activate" ? <ActivateMock /> : <PracticeMock />;
  return (<>
    <PageHero kicker={p.kicker} title={p.title} lead={p.lead}><Buttons /></PageHero>
    <div className="wrap pb-16">{mock}</div>
    <section className="wrap pb-16"><Tabs items={p.features} /></section>
    <section className="border-t border-rule"><div className="wrap grid gap-10 py-16 lg:grid-cols-[2fr_3fr]">
      <div><p className="kicker mb-4">Made for realism</p><h2 className="h2">What sets PracticePitch apart</h2><p className="copy mt-5 max-w-sm">The AI models your buyer, applies your standard and shows its evidence on every judgment.</p></div>
      <div>{p.edge.map(([t, d]) => <div key={t} className="border-b border-rule py-5"><h3 className="h4">{t}</h3><p className="copy mt-2">{d}</p></div>)}</div>
    </div></section>
    <section className="border-t border-rule"><div className="wrap grid py-12 md:grid-cols-3">{stats.map(([n, l]) => <div key={l} className="border-rule py-6 md:border-r md:px-6 md:last:border-0"><p className="font-mono text-5xl">{n}</p><p className="kicker mt-3">{l}</p></div>)}</div></section>
    <section className="border-t border-rule"><div className="wrap py-16"><p className="kicker mb-4">The adoption problem</p><h2 className="h2 mb-4 max-w-3xl">Adoption decides return on investment.</h2><p className="copy mb-10 max-w-2xl">PracticePitch gives reps an immediate payoff on every session, so usage holds after rollout.</p><Tabs items={p.adoption} /></div></section>
    <section className="border-t border-rule"><div className="wrap py-16"><p className="kicker mb-8">Resources</p><div className="grid gap-px bg-rule md:grid-cols-3">{links.map(([k, t, h]) => <Link key={h} href={h} className="bg-ink p-6 hover:bg-panel"><p className="kicker mb-8">{k}</p><p className="text-lg leading-snug">{t}</p></Link>)}</div></div></section>
    <Faq items={p.faq} /><Cta title={"Put AI to work\non your pipeline."} />
  </>);
}
