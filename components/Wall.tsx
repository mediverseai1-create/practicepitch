/** Grid of the conversations reps can rehearse, in place of a customer logo wall. */
const items = ["Cold calls", "Discovery", "Demos", "Objections", "Pricing talks", "Negotiation", "Renewals", "Expansion", "Follow-ups", "Gatekeepers", "Procurement", "Security review", "Win-backs", "Referrals", "Onboarding", "Upsell", "Inbound", "Outbound", "QBRs", "Closing", "Multithreading", "Voicemail", "Partner calls", "Hiring screens"];

export default function Wall() {
  return (<section className="wrap py-16">
    <div className="mb-7 flex flex-wrap items-end justify-between gap-6">
      <p className="kicker max-w-[240px] !leading-relaxed">AI simulation for every conversation that moves revenue.</p>
      <p className="flex gap-8 font-mono"><span><b className="text-base font-normal">6</b> <span className="text-[10px] text-muted">built-in AI buyers</span></span><span><b className="text-base font-normal">10</b> <span className="text-[10px] text-muted">languages</span></span></p>
    </div>
    <div className="grid grid-cols-2 border-l border-t border-rule sm:grid-cols-4 lg:grid-cols-8">{items.map((t) => (
      <div key={t} className="flex h-[87px] items-center justify-center gap-2 border-b border-r border-rule px-2 text-center text-[13px] font-semibold text-muted"><span aria-hidden className="h-1.5 w-1.5 shrink-0 bg-muted" />{t}</div>))}
    </div>
  </section>);
}
