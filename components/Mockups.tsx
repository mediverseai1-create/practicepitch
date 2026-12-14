/** Original product illustrations built in HTML. Names and data are fictional. */
const Bubble = ({ who, t, children, me }: { who: string; t: string; children: React.ReactNode; me?: boolean }) => (
  <div className={`flex ${me ? "justify-end" : ""}`}><div className="max-w-[82%] border border-rule bg-panel px-2.5 py-2">
    <p className="mb-1 flex justify-between gap-6 text-[9px] font-semibold"><span>{who}</span><span className="text-dim">{t}</span></p>
    <p className="text-[10px] leading-snug">{children}</p></div></div>
);
const Caption = ({ n }: { n: string }) => <p className="kicker mt-4 flex justify-between"><span>{n}</span><span>Illustrative product view</span></p>;

export function PracticeMock() {
  return (<div><div className="grid gap-2 md:grid-cols-[2fr_3fr]">
    <div className="space-y-2 border border-rule p-2.5">
      <p className="flex justify-between font-mono text-[9px] uppercase"><span>Transcript</span><span>02:14</span></p>
      <Bubble who="Dana Ruiz · AI" t="0:02">This is Dana. I don&apos;t recognise the number.</Bubble>
      <Bubble who="You" t="0:05" me>Hi Dana, Sam from Northwind. You weren&apos;t expecting me.</Bubble>
      <Bubble who="Dana Ruiz · AI" t="0:09">No, I wasn&apos;t. What is it?</Bubble>
      <Bubble who="You" t="0:12" me>Could I take half a minute on why I rang, then you decide?</Bubble>
      <Bubble who="Dana Ruiz · AI" t="0:19">Half a minute. Go.</Bubble>
    </div>
    <div className="border border-rule p-3">
      <div className="mb-3 grid grid-cols-3 gap-1.5 text-[9px]">{[["✓", "Asked for time", 1], ["✕", "Used research", 0], ["✕", "Set next step", 0]].map(([i, l, ok]) => <div key={l as string} className="border border-rule p-2"><span className={ok ? "text-good" : "text-bad"}>{i}</span> {l}</div>)}</div>
      <p className="text-[11px] font-semibold"><span className="text-good">✓</span> Asked for time</p>
      <div className="mt-3 border border-rule bg-panel p-3 text-[10px] leading-relaxed text-muted">
        <p className="mb-2 font-mono uppercase text-paper">Why this score</p>
        <ol className="list-decimal space-y-1.5 pl-4"><li>The review looked at the first exchange of the call.</li><li>At 0:12 you asked to take half a minute before explaining.</li><li>The request names a short, specific window.</li><li>It leaves the decision to continue with the buyer.</li><li>Dana agreed, so the opener earned the right to carry on.</li></ol>
      </div>
    </div>
  </div><Caption n="01 / Practice" /></div>);
}

export function PerformMock() {
  return (<div><div className="border border-rule">
    <p className="flex justify-between border-b border-rule px-3 py-2 font-mono text-[10px] uppercase"><span>Harbor Freightways · Discovery</span><span>↗ Share</span></p>
    <div className="grid md:grid-cols-2">
      <div className="space-y-3 border-rule p-4 md:border-r">
        <p className="text-xs text-dim">▶ ━━━━━──────── 08:42</p>
        <Bubble who="Priya (buyer)" t="08:42">We add twelve reps in spring and managers already can&apos;t shadow everyone.</Bubble>
        <Bubble who="You" t="09:06" me>What happens to your ramp target if that stays true?</Bubble>
      </div>
      <div className="p-4 text-xs"><div className="mb-3 flex items-end justify-between"><span className="font-mono uppercase">Discovery scorecard</span><span className="font-mono text-2xl">78%</span></div>
        {[["✓", "Surfaced a business problem", "2/2"], ["✓", "Tied value to that problem", "2/2"], ["−", "Put a number on the impact", "1/2"]].map(([i, l, s]) => <p key={l} className="flex justify-between border-t border-rule py-2.5"><span>{i} {l}</span><span>{s}</span></p>)}
        <div className="mt-2 border border-rule bg-panel p-3"><p className="kicker mb-1">Coaching opportunity</p>Ask what a slow ramp costs per month before presenting.</div>
      </div>
    </div>
  </div><Caption n="02 / Perform" /></div>);
}

export function ActivateMock() {
  return (<div><div className="border border-rule p-4">
    <svg viewBox="0 0 600 300" className="w-full" role="img" aria-label="Roleplays, calls, deals, email and notes connected to Scout">
      {["Roleplays", "Calls", "Deals", "Email", "Notes"].map((l, i) => (<g key={l}>
        <path d={`M140 ${34 + i * 58} C 260 ${34 + i * 58}, 270 150, 380 150`} fill="none" stroke="#50504c" />
        <rect x="20" y={16 + i * 58} width="120" height="36" fill="#262626" stroke="#50504c" />
        <text x="80" y={38 + i * 58} textAnchor="middle" fontSize="11" fill="#e9e9e4" fontFamily="monospace">{l.toUpperCase()}</text></g>))}
      <rect x="380" y="105" width="190" height="90" fill="#deded5" />
      <text x="475" y="156" textAnchor="middle" fontSize="22" fill="#202020" fontFamily="monospace">SCOUT</text>
    </svg>
    <p className="copy mt-2 text-center">Your practice, calls and deals, read together by rep and by account.</p>
  </div><Caption n="03 / Activate" /></div>);
}

export function LibraryMock() {
  return (<div className="border border-rule p-3"><p className="kicker mb-3">AI buyers</p><div className="grid grid-cols-3 gap-2">
    {[["Dana Ruiz", "Cold call"], ["Marcus Lee", "Discovery"], ["Ines Park", "Objections"], ["Tom Adler", "Renewal"], ["Asha Nair", "Demo"], ["Leo Grant", "Negotiation"]].map(([n, r]) => (
      <div key={n} className="border border-rule bg-panel p-3"><div className="mb-6 flex h-10 w-10 items-center justify-center bg-bone font-mono text-ink">{n[0]}</div><p className="text-xs">{n}</p><p className="kicker">{r}</p></div>))}
  </div></div>);
}
