import Link from "next/link";
import Waves from "@/components/Waves";
import { Arrow, Buttons, Cta, Faq } from "@/components/ui";
import { ActivateMock, PerformMock, PracticeMock } from "@/components/Mockups";
import { commonFaq, industries } from "@/content/pages";
import { scenarios } from "@/content/articles";

const steps = [
  { id: "practice", n: "01", name: "Practice", kicker: "AI sales roleplay", title: "Rehearse\nwhat works.", text: "Talk through real situations with AI buyers shaped by your sales process and the habits of your strongest reps.", link: "Explore Practice", news: ["Buyers from notes", "/change-log"], mock: <PracticeMock /> },
  { id: "perform", n: "02", name: "Perform", kicker: "Live call follow-through", title: "Do the right thing on real calls.", text: "Upload conversations and score them. See what is working, find the coaching gap and send the follow-up.", link: "Explore Perform", news: ["Audio upload", "/change-log"], mock: <PerformMock /> },
  { id: "activate", n: "03", name: "Activate", kicker: "Scout Activate", title: "Put insight\nto work.", text: "Join up practice, calls and deals so coaching and next steps come from the whole picture.", link: "Explore Scout Activate", news: ["Ask Scout", "/product/activate"], mock: <ActivateMock /> },
];
const tools = ["Zoom", "Google Meet", "Microsoft Teams", "Gong", "Salesforce", "HubSpot"];

export default function Home() {
  return (<>
    <section className="wrap pt-14 md:pt-[72px]">
      <div className="grid items-end gap-8 lg:grid-cols-[2fr_1fr]">
        <div><p className="kicker mb-7">AI sales coaching for serious revenue teams</p>
          <h1 className="h1 !text-[36px] sm:!text-[46px] xl:!text-[64px]">Read the room.<br />Ready every rep.</h1></div>
        <div className="max-w-md"><p className="lead mb-6">Help each seller understand the buyer and respond like your best. Rehearse with lifelike AI prospects, learn from real calls and get clear guidance on every deal.</p><Buttons /></div>
      </div>
      <div className="mt-16 grid gap-3 px-2 md:grid-cols-3"><Waves variant="tangle" className="h-52" /><Waves variant="flow" className="hidden h-52 md:block" /><Waves variant="scatter" className="hidden h-52 md:block" /></div>
    </section>

    <section className="wrap py-16"><p className="kicker mb-6">Built for teams that sell by talking to people.</p>
      <div className="grid grid-cols-2 border-l border-t border-rule md:grid-cols-5">{Object.entries(industries).map(([slug, i]) => <Link key={slug} href={`/industries/${slug}`} className="flex h-20 items-center justify-center border-b border-r border-rule px-3 text-center font-mono text-[11px] uppercase text-muted hover:bg-panel hover:text-paper">{i.kicker}</Link>)}</div>
    </section>

    <section className="wrap">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-rule pb-6"><h2 className="h2 !text-[26px]">How it works</h2>
        <nav className="flex gap-6 font-mono text-[10px] uppercase text-muted">{steps.map((s) => <a key={s.id} href={`#${s.id}`} className="underline-offset-8 hover:text-paper hover:underline">{s.n} {s.name}</a>)}</nav></div>
      {steps.map((s) => (
        <div key={s.id} id={s.id} className="grid gap-10 border-b border-rule py-14 lg:grid-cols-[2fr_5fr]">
          <div><p className="kicker">{s.n}&ensp;{s.name}</p><p className="kicker mt-8 !text-dim">{s.kicker}</p>
            <h3 className="h3 mt-4 max-w-xs whitespace-pre-line">{s.title}</h3><p className="copy mt-5 max-w-xs">{s.text}</p>
            <Link href={`/product/${s.id}`} className="textlink mt-7">{s.link} <Arrow /></Link>
            <p className="mt-6 font-mono text-[9px] text-muted">New: <Link href={s.news[1]} className="ml-2 hover:underline">{s.news[0]} ↗</Link></p></div>
          <div className="min-w-0">{s.mock}</div>
        </div>))}
    </section>

    <section className="wrap py-16"><p className="kicker border-t border-rule pt-6">Customer scenarios</p>
      <div className="mt-6 grid gap-6 md:grid-cols-2"><h2 className="h2">Better conversations show<br />up in the numbers.</h2><p className="copy max-w-sm md:justify-self-end">How different revenue teams could use PracticePitch. These are worked examples, not customer testimonials.</p></div>
      <div className="mt-12 grid gap-8 md:grid-cols-3">{scenarios.map((s) => (
        <article key={s.slug} className="flex flex-col border-t border-rule pt-6"><p className="font-mono text-sm uppercase">{s.who}</p><p className="mt-6 text-lg leading-relaxed text-muted">{s.quote}</p>
          <p className="kicker mb-6 mt-6">{s.role}</p><Link href={`/case-studies/${s.slug}`} className="mt-auto font-mono text-[9px] uppercase hover:underline">Read the full scenario <Arrow /></Link></article>))}</div>
    </section>

    <section className="border-t border-rule"><div className="wrap py-16"><p className="kicker mb-4">Built for larger teams</p>
      <div className="flex flex-wrap items-end justify-between gap-6"><h2 className="h2">Better selling for every team,<br />market and language.</h2><Link href="/enterprise" className="textlink">Explore enterprise <Arrow /></Link></div>
      <div className="mt-12 grid border-t border-rule md:grid-cols-3">{[["Practise in many languages", "Buyers can hold a conversation and give feedback in the languages your reps sell in."], ["Keep conversations private", "Row-level security separates each organisation, and recordings sit in private storage."], ["Fit your controls", "Roles for owners, managers and reps, with exports for your own reviews."]].map(([t, d]) => <div key={t} className="border-b border-rule py-8 md:border-r md:px-6 md:first:pl-0 md:last:border-r-0"><h3 className="h4 mb-4">{t}</h3><p className="copy">{d}</p></div>)}</div>
      <Link href="/security" className="mt-6 inline-block font-mono text-[10px] uppercase hover:underline">How we handle security ↗</Link>
    </div></section>

    <section className="border-t border-rule"><div className="wrap grid gap-10 py-16 lg:grid-cols-[2fr_3fr]">
      <div><p className="kicker mb-4">Works beside your stack</p><h2 className="h2">Coaching where<br />selling happens.</h2><p className="copy mt-5 max-w-sm">Bring transcripts and recordings from the tools your team already uses, and take results with you as CSV.</p><Link href="/integrations" className="textlink mt-6">View all integrations <Arrow /></Link></div>
      <div className="grid grid-cols-2 border-l border-t border-rule sm:grid-cols-3">{tools.map((t) => <div key={t} className="flex h-28 flex-col items-center justify-center border-b border-r border-rule font-mono text-xs uppercase">{t}<span className="kicker mt-2">File transfer</span></div>)}</div>
    </div></section>

    <Faq items={commonFaq} />
    <Cta />
  </>);
}
