/** Grid of the conversations reps can rehearse, in place of a customer logo wall. */
const items = ["Cold calls", "Discovery", "Demos", "Objections", "Pricing talks", "Negotiation", "Renewals", "Expansion", "Follow-ups", "Gatekeepers", "Procurement", "Security review", "Win-backs", "Referrals", "Onboarding", "Upsell", "Inbound", "Outbound", "QBRs", "Closing", "Multithreading", "Voicemail", "Partner calls", "Hiring screens"];
const glyphs = ["◆", "◉", "▲", "■", "✦", "◐", "⬡", "✚"];

export default function Wall() {
  return (<section className="wrap py-16">
    <div className="mb-7 flex flex-wrap items-end justify-between gap-6">
      <p className="kicker max-w-[240px] !leading-relaxed">Helping revenue teams rehearse every conversation that matters.</p>
      <p className="flex gap-8 font-mono"><span><b className="text-base font-normal">6</b> <span className="text-[10px] text-muted">built-in buyers</span></span><span><b className="text-base font-normal">10</b> <span className="text-[10px] text-muted">languages</span></span></p>
    </div>
    <div className="grid grid-cols-2 border-l border-t border-rule sm:grid-cols-4 lg:grid-cols-8">{items.map((t, i) => (
      <div key={t} className="flex h-[87px] items-center justify-center gap-2 border-b border-r border-rule px-2 text-center text-[13px] font-semibold text-muted"><span aria-hidden>{glyphs[(i * 3) % glyphs.length]}</span>{t}</div>))}
    </div>
  </section>);
}
