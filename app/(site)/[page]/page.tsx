import { notFound } from "next/navigation";
import Link from "next/link";
import { Cta, PageHero } from "@/components/ui";
import { releases } from "@/content/articles";
import { simple } from "@/content/simple";

type P = { params: Promise<{ page: string }> };
const changeLog = { kicker: "Change log", title: "What is new", lead: "Product updates, newest first.", sections: releases.map(([d, t, b]) => [`${d} · ${t}`, b] as [string, string]) };
const get = (k: string) => (k === "change-log" ? changeLog : Object.hasOwn(simple, k) ? simple[k] : undefined);
export const dynamicParams = false;
export const generateStaticParams = () => [...Object.keys(simple), "change-log"].map((page) => ({ page }));
export async function generateMetadata({ params }: P) { return { title: get((await params).page)?.title }; }

export default async function Simple({ params }: P) {
  const { page } = await params, p = get(page);
  if (!p) notFound();
  return (<><PageHero kicker={p.kicker} title={p.title} lead={p.lead} />
    <div className="wrap pb-16">{p.sections.map(([h, t]) => <section key={h} className="grid gap-4 border-t border-rule py-8 md:grid-cols-[2fr_3fr]"><h2 className="h4">{h}</h2><p className="copy max-w-2xl">{t}</p></section>)}
      {p.kicker !== "Legal" && <Link href="/book-a-demo" className="textlink">Get in touch →</Link>}</div>
    <Cta /></>);
}
