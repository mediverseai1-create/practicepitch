import Wall from "@/components/Wall";
import { CardsArt, SealArt, VaultArt } from "@/components/Art";
import Waves from "@/components/Waves";
import { Buttons, Cta, Faq } from "@/components/ui";
import { ActivateMock, PerformMock, PracticeMock } from "@/components/Mockups";
import { commonFaq } from "@/content/pages";

const steps = [
  { id: "practice", n: "01", name: "Practice", kicker: "AI buyer simulation", title: "AI simulates\nyour buyers.", text: "The engine generates decision-makers from your product, market and objections, holds a live conversation and scores every attempt against your standard.", mock: <PracticeMock /> },
  { id: "perform", n: "02", name: "Perform", kicker: "AI call analysis", title: "AI analyzes every call you upload.", text: "It transcribes the recording, grades each criterion with quoted evidence, exposes the coaching gap and drafts the follow-up.", mock: <PerformMock /> },
  { id: "activate", n: "03", name: "Activate", kicker: "Scout Activate", title: "AI decides\nwhat comes next.", text: "Scout reads practice, calls and deals together, flags the risk in each opportunity and recommends the next action.", mock: <ActivateMock /> },
];
const tools = ["Zoom", "Google Meet", "Microsoft Teams", "Gong", "Salesforce", "HubSpot"];

export default function Home() {
  return (<>
    <section className="wrap pt-14 md:pt-[72px]">
      <div className="grid items-end gap-8 lg:grid-cols-[2fr_1fr]">
        <div><p className="kicker mb-7">The AI-native sales performance platform</p>
          <h1 className="h1 !text-[36px] sm:!text-[46px] xl:!text-[64px]">AI that trains, scores <br className="hidden sm:block" />and directs every rep.</h1></div>
        <div className="max-w-md"><p className="lead mb-6">PracticePitch simulates your buyers, analyzes your calls, flags deal risk and recommends the next action, so revenue teams ramp faster and protect winnable pipeline.</p><Buttons /></div>
      </div>
      <div className="mt-16 grid gap-3.5 px-2.5 md:grid-cols-3"><Waves variant="tangle" className="h-[260px]" /><Waves variant="flow" className="hidden h-[260px] md:block" /><Waves variant="scatter" className="hidden h-[260px] md:block" /></div>
    </section>

    <Wall />

    <section className="wrap">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-rule pb-6"><h2 className="h2 !text-[26px]">How it works</h2>
        <nav className="flex gap-6 font-mono text-[10px] uppercase text-muted">{steps.map((s) => <a key={s.id} href={`#${s.id}`} className="underline-offset-8 hover:text-paper hover:underline">{s.n} {s.name}</a>)}</nav></div>
      {steps.map((s) => (
        <div key={s.id} id={s.id} className="grid gap-10 border-b border-rule py-14 lg:grid-cols-[minmax(0,460px)_minmax(0,1fr)]">
          <div className="self-center"><p className="kicker">{s.n}&ensp;{s.name}</p><p className="kicker mt-8 !text-dim">{s.kicker}</p>
            <h3 className="h3 mt-4 max-w-xs whitespace-pre-line">{s.title}</h3><p className="copy mt-5 max-w-xs">{s.text}</p></div>
          <div className="min-w-0">{s.mock}</div>
        </div>))}
    </section>

    <section className="wrap py-16"><p className="kicker border-t border-rule pt-6">Business outcomes</p>
      <h2 className="h2 mt-6 max-w-3xl">Built to move revenue, cost, speed and risk.</h2>
      <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">{[["Revenue", "Sharper conversations", "AI scores discovery, objection handling and next steps, then targets practice at the skills losing deals."], ["Cost", "Fewer manager hours", "AI runs the mock calls and first-pass reviews, so leaders spend their time on coaching decisions."], ["Speed", "Faster ramp", "New hires rehearse with simulated buyers from day one and get a scored review after every attempt."], ["Risk", "Earlier warnings", "AI surfaces missing stakeholders, open unknowns and weak next steps before the forecast depends on them."]].map(([k, t, d]) => (
        <article key={k} className="border-t border-rule pt-6"><p className="kicker">{k}</p><h3 className="h4 mb-4 mt-6">{t}</h3><p className="copy">{d}</p></article>))}</div>
    </section>

    <section className="border-t border-rule"><div className="wrap py-16"><p className="kicker mb-4">Built for scale</p>
      <div className="flex flex-wrap items-end justify-between gap-6"><h2 className="h2">One AI standard for every team,<br />market and language.</h2></div>
      <div className="mt-12 grid gap-y-10 md:grid-cols-3 md:gap-x-12">{([[<CardsArt key="c" />, "Simulate global buyers", "AI buyers converse and score in the languages your teams sell in."], [<VaultArt key="v" />, "Isolate every organization", "Row-level security separates each organization, and recordings sit in private storage."], [<SealArt key="s" />, "Govern access", "Owner, manager and rep roles, with exports for audit and reporting."]] as const).map(([art, t, d]) => <div key={t}>{art}<h3 className="h4 mb-4 mt-12">{t}</h3><p className="copy max-w-xs">{d}</p></div>)}</div>
    </div></section>

    <section className="border-t border-rule"><div className="wrap grid gap-10 py-16 lg:grid-cols-[2fr_3fr]">
      <div><p className="kicker mb-4">Works with your revenue stack</p><h2 className="h2">Intelligence from the calls<br />you already run.</h2><p className="copy mt-5 max-w-sm">Upload transcripts and recordings from your meeting and dialer tools. AI turns them into scores and actions, exportable as CSV.</p></div>
      <div className="grid grid-cols-2 self-center border-l border-t border-rule sm:grid-cols-3">{tools.map((t) => <div key={t} className="flex h-[138px] flex-col items-center justify-center gap-4 border-b border-r border-rule"><span aria-hidden className="flex h-9 w-9 items-center justify-center rounded-full bg-muted font-mono text-base text-ink">{t.replace("Microsoft ", "")[0]}</span><span className="font-mono text-[11px] text-muted">{t}</span></div>)}</div>
    </div></section>

    <Faq items={commonFaq} />
    <Cta />
  </>);
}
