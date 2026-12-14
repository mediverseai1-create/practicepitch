import Link from "next/link";
import { PageHero, Cta } from "@/components/ui";
import { articles } from "@/content/articles";

export const metadata = { title: "Blog" };
export default async function Blog({ searchParams }: { searchParams: Promise<{ category?: string; q?: string }> }) {
  const { category, q = "" } = await searchParams;
  const list = articles.filter((a) => (!category || a.category === category) && (a.title + a.summary).toLowerCase().includes(q.toLowerCase()));
  return (<><PageHero kicker="Blog" title="Notes on selling and coaching" lead="Practical guidance on openers, scorecards, ramp plans and deal reviews." />
    <section className="wrap pb-20"><div className="mb-8 flex flex-wrap items-center gap-2 border-t border-rule pt-6">
      {["", ...new Set(articles.map((a) => a.category))].map((c) => <Link key={c} href={c ? `/blog?category=${c}` : "/blog"} className={(category ?? "") === c ? "btn-solid !h-8" : "btn-line !h-8"}>{c || "All"}</Link>)}
      <form className="ml-auto"><input name="q" defaultValue={q} placeholder="Search articles" aria-label="Search articles" className="input" /></form></div>
      <div className="grid gap-px bg-rule md:grid-cols-3">{list.map((a) => <Link key={a.slug} href={`/blog/${a.slug}`} className="bg-ink p-6 hover:bg-panel"><p className="kicker">{a.category} · {a.date}</p><h2 className="h3 my-6 !text-xl">{a.title}</h2><p className="copy">{a.summary}</p></Link>)}</div>
      {!list.length && <p className="copy">No articles match.</p>}</section><Cta /></>);
}
