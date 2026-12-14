import { notFound } from "next/navigation";
import { Cta, PageHero } from "@/components/ui";
import { scenarios } from "@/content/articles";

export const generateStaticParams = () => scenarios.map((s) => ({ slug: s.slug }));
export default async function Case({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params, s = scenarios.find((x) => x.slug === slug);
  if (!s) notFound();
  return (<><PageHero kicker={`Illustrative scenario · ${s.role}`} title={s.who} lead={s.quote} />
    <div className="wrap max-w-3xl pb-16">{[["The challenge", s.challenge], ["The plan", s.approach], ["What to measure", s.measure]].map(([h, t]) => <section key={h} className="border-t border-rule py-8"><h2 className="h4 mb-3">{h}</h2><p className="lead">{t}</p></section>)}</div><Cta /></>);
}
