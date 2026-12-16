/** Original product illustrations built in HTML. Names and data are fictional. */
import { ActivateArt } from "./Art";

const Bubble = ({ who, t, children, me, ai }: { who: string; t: string; children: React.ReactNode; me?: boolean; ai?: boolean }) => (
  <div className={`flex items-end gap-2 ${me ? "flex-row-reverse" : ""}`}>
    <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-rule text-[8px] text-muted">{who[0]}</span>
    <div className="max-w-[78%] border border-rule bg-panel px-2.5 py-2">
      <p className="mb-1 flex justify-between gap-6 text-[9px] font-semibold"><span className="border-l-2 border-bone/60 pl-1">{who}{ai && <span className="ml-1 bg-bone px-1 text-[7px] text-ink">AI</span>}</span><span className="font-mono font-normal text-dim">{t}</span></p>
      <p className="text-[10px] leading-snug">{children}</p></div></div>
);
const Caption = ({ n }: { n: string }) => <p className="kicker mt-3 flex justify-between !text-[9px]"><span>{n}</span><span>Illustrative product view</span></p>;
const Person = ({ className }: { className: string }) => (
  <svg viewBox="0 0 100 70" className={className} preserveAspectRatio="xMidYMid slice" aria-hidden><rect width="100" height="70" fill="#34342f" /><circle cx="50" cy="28" r="13" fill="#8d8d85" /><path d="M22 70c2-19 13-26 28-26s26 7 28 26z" fill="#8d8d85" /></svg>
);

export function PracticeMock() {
  const chips: [string, boolean][] = [["Asked for time?", true], ["Used research?", false], ["Next step agreed?", false], ["Meeting booked?", false]];
  return (<div><div className="grid gap-2 md:grid-cols-[2fr_3fr]">
    <div className="flex flex-col gap-2">
      <div className="flex items-center gap-3 border border-rule px-3 py-2.5 text-[10px] text-muted"><span>▶</span><span className="h-px flex-1 bg-rule"><span className="block h-px w-1/12 bg-paper" /></span><span className="font-mono">02:14</span></div>
      <div className="flex-1 space-y-2.5 border border-rule p-2.5">
        <div className="flex items-center justify-between"><p className="font-mono text-[9px] uppercase">Transcript</p><span className="w-1/2 border border-rule px-2 py-1 text-[9px] text-dim">⌕ Search</span></div>
        <Bubble who="Dana Ruiz" t="0:02" ai>This is Dana. I don&apos;t recognise the number.</Bubble>
        <Bubble who="You" t="0:05" me>Hi Dana, Sam from Northwind. You weren&apos;t expecting me.</Bubble>
        <Bubble who="Dana Ruiz" t="0:09" ai>No, I wasn&apos;t. What is it?</Bubble>
        <Bubble who="You" t="0:12" me>Could I take half a minute on why I rang, then you decide?</Bubble>
        <Bubble who="Dana Ruiz" t="0:19" ai>Half a minute. Go.</Bubble>
      </div>
    </div>
    <div className="min-w-0 border border-rule p-3">
      <p className="mb-3 text-[10px] text-muted">‹ View full scorecard</p>
      <div className="mb-4 flex gap-1.5 overflow-hidden text-[9px] font-semibold">{chips.map(([l, ok], i) => <div key={l} className={`min-w-[88px] flex-1 border border-rule p-2 leading-tight ${i ? "" : "bg-panel"}`}><span className={ok ? "text-good" : "text-bad"}>{ok ? "●" : "✕"}</span> {l}</div>)}</div>
      <p className="text-[11px] font-semibold"><span className="text-good">●</span> Asked for time?</p><p className="ml-4 text-[9px] text-dim">Opener</p>
      <div className="mt-3 border border-rule bg-panel p-3 text-[10px] leading-relaxed text-muted">
        <p className="mb-2 font-mono text-[9px] uppercase text-paper">✦ PracticePitch AI</p>
        <p className="mb-2 font-semibold text-paper">Why were you scored this way?</p>
        <ol className="list-decimal space-y-1.5 pl-4"><li>The review looked at the first exchange of the call.</li><li>At 0:12 you said: “Could I take half a minute on why I rang, then you decide?”</li><li>This meets the criterion because:
          <ol className="mt-1 list-[lower-alpha] pl-4"><li>You named a short, specific window.</li><li>You left the choice to continue with the buyer.</li></ol></li><li>Dana accepted: “Half a minute. Go.”</li></ol>
        <p className="mt-3 font-semibold text-paper">The opener earned the right to carry on.</p>
      </div>
    </div>
  </div><Caption n="01 / Practice" /></div>);
}

export function PerformMock() {
  return (<div><div className="border border-rule">
    <div className="flex items-center justify-between border-b border-rule px-4 py-3 text-xs font-semibold"><span>▣ Harbor Freightways · Discovery</span><span className="border border-rule px-2 py-1 text-[10px] font-normal">↗ Share</span></div>
    <div className="grid md:grid-cols-[2fr_3fr]">
      <div className="space-y-3 border-rule p-4 md:border-r">
        <div className="relative"><Person className="aspect-[16/9] w-full" /><span className="absolute bottom-2 left-2 bg-ink/80 px-2 py-0.5 text-[9px]">Priya</span><Person className="absolute bottom-2 right-2 h-12 w-14 border border-bone/60" /></div>
        <p className="flex items-center gap-2 text-[10px] text-muted">▶ <span className="h-px flex-1 bg-rule"><span className="block h-px w-1/2 bg-paper" /></span> 08:42</p>
        <p className="text-[10px] text-muted"><b className="text-paper">Priya</b> 08:42<br />We add twelve reps in spring and managers can&apos;t shadow everyone already.</p>
        <p className="text-[10px] text-muted"><b className="text-paper">You</b> 09:06<br />What happens to your ramp target if that stays true?</p>
      </div>
      <div className="p-4 text-[11px]">
        <p className="mb-4 flex gap-4 text-muted"><span>Overview</span><span className="bg-panel px-2 text-paper">Scorecard</span><span>Coaching</span></p>
        <p className="text-[10px] text-dim">Discovery scorecard</p>
        <p className="mb-3 flex justify-between text-xs font-semibold"><span>Overall score</span><span className="text-lg">78%</span></p>
        <p className="flex justify-between border-t border-rule py-2.5"><span><span className="text-good">●</span> Surfaced a business problem</span><span>2/2</span></p>
        <p className="mb-2 border-l border-rule pl-3 text-[10px] text-muted">“Managers can&apos;t shadow everyone already.” <span className="ml-1 border border-rule px-1">08:42 ↗</span></p>
        <p className="flex justify-between border-t border-rule py-2.5"><span><span className="text-good">●</span> Tied value to that problem</span><span>2/2</span></p>
        <p className="flex justify-between border-t border-rule py-2.5"><span>◐ Put a number on the impact</span><span>1/2</span></p>
        <div className="mt-2 border border-rule bg-panel p-3"><p className="mb-1 font-semibold">Coaching opportunity</p><p className="text-muted">Ask what a slow ramp costs per month before presenting.</p></div>
      </div>
    </div>
  </div><Caption n="02 / Perform" /></div>);
}

export function ActivateMock() {
  return (<div><ActivateArt /><p className="kicker mt-3 flex justify-between !text-[9px]"><span>03 / Activate</span><a href="/integrations" className="hover:underline">All sources →</a></p></div>);
}

export function LibraryMock() {
  return (<div className="border border-rule p-3"><p className="kicker mb-3">AI buyers</p><div className="grid grid-cols-3 gap-2">
    {[["Dana Ruiz", "Cold call"], ["Marcus Lee", "Discovery"], ["Ines Park", "Objections"], ["Tom Adler", "Renewal"], ["Asha Nair", "Demo"], ["Leo Grant", "Cold call"]].map(([n, r]) => (
      <div key={n} className="border border-rule bg-panel"><Person className="aspect-[4/3] w-full" /><div className="p-2"><p className="text-xs">{n}</p><p className="kicker">{r}</p></div></div>))}
  </div></div>);
}
