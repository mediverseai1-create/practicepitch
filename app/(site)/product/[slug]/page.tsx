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

const stats = [["0–100", "weighted score on every reviewed conversation."], ["1", "shared scorecard standard for practice and live calls."], ["24/7", "practice time, without booking a manager."]];
const links = [["Scenario", "A four week ramp for a growing software team.", "/case-studies/software-ramp", "Read scenario"], ["Guide", "How to write a scorecard reps will trust.", "/blog/writing-scorecards", "Read article"], ["Walkthrough", "Follow the product from buyer to scored review.", "/demos", "See demos"]];

export default async function Product({ params }: P) {
  const { slug } = await params, p = products[slug];
  if (!p) notFound();
  const mock = slug === "perform" ? <PerformMock /> : slug === "activate" ? <ActivateMock /> : <PracticeMock />;
  return (<>
    <PageHero kicker={p.kicker} title={p.title} lead={p.lead}><Buttons primary={["Try now", "/signup"]} secondary={["Book a demo", "/book-a-demo"]} /></PageHero>
    <div className="wrap pb-16">{mock}</div>
    <section className="wrap pb-16"><Tabs items={p.features} /></section>
    <section className="border-t border-rule"><div className="wrap grid gap-10 py-16 lg:grid-cols-[2fr_3fr]">
      <div><p className="kicker mb-4">Made for realism</p><h2 className="h2">What sets PracticePitch apart</h2><p className="copy mt-5 max-w-sm">Practice only helps when it feels like the job. These choices shape the product from setup to feedback.</p></div>
      <div>{p.edge.map(([t, d]) => <div key={t} className="border-b border-rule py-5"><h3 className="h4">{t}</h3><p className="copy mt-2">{d}</p></div>)}</div>
    </div></section>
    <section className="border-t border-rule"><div className="wrap grid py-12 md:grid-cols-3">{stats.map(([n, l]) => <div key={l} className="border-rule py-6 md:border-r md:px-6 md:last:border-0"><p className="font-mono text-5xl">{n}</p><p className="kicker mt-3">{l}</p></div>)}</div></section>
    <section className="border-t border-rule"><div className="wrap py-16"><p className="kicker mb-4">The adoption problem</p><h2 className="h2 mb-4 max-w-3xl">Reps are not paid to practise.</h2><p className="copy mb-10 max-w-2xl">A tool people ignore changes nothing. PracticePitch is designed so practice is short, relevant and useful to the person doing it.</p><Tabs items={p.adoption} /></div></section>
    <section className="border-t border-rule"><div className="wrap py-16"><p className="kicker mb-8">Resources</p><div className="grid gap-px bg-rule md:grid-cols-3">{links.map(([k, t, h, c]) => <Link key={h} href={h} className="bg-ink p-6 hover:bg-panel"><p className="kicker mb-8">{k}</p><p className="mb-8 text-lg leading-snug">{t}</p><span className="font-mono text-[10px] uppercase">{c} →</span></Link>)}</div></div></section>
    <Faq items={p.faq} /><Cta title={"Ready to try\nan AI roleplay?"} />
  </>);
}
