import Link from "next/link";
import { notFound } from "next/navigation";
import { Cta, PageHero } from "@/components/ui";
import { articles } from "@/content/articles";

type P = { params: Promise<{ slug: string }> };
export const generateStaticParams = () => articles.map((a) => ({ slug: a.slug }));
export async function generateMetadata({ params }: P) { const a = articles.find((x) => x.slug); const s = (await params).slug; const f = articles.find((x) => x.slug === s) ?? a; return { title: f?.title, description: f?.summary }; }
export default async function Post({ params }: P) {
  const { slug } = await params, a = articles.find((x) => x.slug === slug);
  if (!a) notFound();
  return (<><PageHero kicker={`${a.category} · ${a.date}`} title={a.title} lead={a.summary} />
    <article className="wrap max-w-3xl pb-16">{a.body.map(([h, t]) => <section key={h} className="border-t border-rule py-7"><h2 className="h4 mb-3">{h}</h2><p className="lead">{t}</p></section>)}<Link href="/blog" className="textlink">← All articles</Link></article><Cta /></>);
}
