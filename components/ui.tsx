import Link from "next/link";
import Waves from "./Waves";

export const Arrow = () => <span aria-hidden>→</span>;

export function Buttons({ primary = ["Book a demo", "/book-a-demo"], secondary = ["Try a roleplay", "/signup"] }: { primary?: readonly string[]; secondary?: readonly string[] }) {
  return (<div className="flex flex-wrap gap-2.5">
    <Link href={primary[1]} className="btn-solid">{primary[0]} <Arrow /></Link>
    <Link href={secondary[1]} className="btn-line">{secondary[0]} <Arrow /></Link>
  </div>);
}

export function Faq({ items, title = "Frequently\nasked questions" }: { items: readonly (readonly [string, string])[]; title?: string }) {
  const q = encodeURIComponent("What is PracticePitch, an AI sales practice platform, and how could it help a sales team?");
  const ai = [["ChatGPT", `https://chatgpt.com/?q=${q}`], ["Claude", `https://claude.ai/new?q=${q}`], ["Perplexity", `https://www.perplexity.ai/search?q=${q}`], ["Google", `https://www.google.com/search?udm=50&q=${q}`], ["Grok", `https://grok.com/?q=${q}`]];
  return (<section className="border-t border-rule"><div className="wrap grid gap-10 py-16 lg:grid-cols-[2fr_3fr]">
    <div><p className="kicker mb-4">Questions</p><h2 className="h2 whitespace-pre-line">{title}</h2>
      <p className="kicker mt-8 mb-3">Ask AI about PracticePitch</p>
      <div className="flex flex-wrap">{ai.map(([n, h]) => <a key={n} href={h} target="_blank" rel="noreferrer" aria-label={`Ask ${n}`} title={`Ask ${n}`} className="-ml-px flex h-[54px] w-[54px] items-center justify-center border border-rule font-mono text-sm hover:bg-bone hover:text-ink">{n.slice(0, 2)}</a>)}</div>
    </div>
    <div>{items.map(([question, answer]) => (
      <details key={question} className="group border-b border-rule">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-8 font-mono text-[13px] uppercase">{question}<span className="text-lg group-open:rotate-45">+</span></summary>
        <p className="copy max-w-2xl pb-6">{answer}</p>
      </details>))}
    </div>
  </div></section>);
}

export function Cta({ title = "Make your strongest selling\nthe way everyone sells.", text = "Open a free account, pick an AI buyer and run your first conversation. You will get a scored review showing what landed, what slipped and what to try next." }) {
  return (<section className="border-t border-rule"><div className="wrap grid min-h-[390px] items-center gap-8 py-12 md:grid-cols-[2fr_3fr]">
    <div><h2 className="h2 whitespace-pre-line">{title}</h2><p className="copy mt-5 mb-7 max-w-lg">{text}</p><Buttons /></div>
    <Waves variant="bloom" className="h-72 md:h-[340px]" />
  </div></section>);
}

export function PageHero({ kicker, title, lead, children }: { kicker: string; title: string; lead: string; children?: React.ReactNode }) {
  return (<section className="wrap pb-14 pt-16 md:pt-24">
    <p className="kicker mb-6">{kicker}</p><h1 className="h1 max-w-5xl">{title}</h1>
    <p className="lead mt-6 max-w-2xl">{lead}</p>{children && <div className="mt-8">{children}</div>}
  </section>);
}
