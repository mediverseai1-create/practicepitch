"use client";
import { useState } from "react";

export default function Tabs({ items }: { items: [string, string][] }) {
  const [i, setI] = useState(0);
  return (<div className="grid border border-rule md:grid-cols-[2fr_3fr]">
    <div role="tablist" className="border-rule md:border-r">{items.map(([t], n) => <button key={t} role="tab" aria-selected={i === n} onClick={() => setI(n)} className={`block w-full border-b border-rule px-5 py-4 text-left font-mono text-[11px] uppercase ${i === n ? "bg-bone text-ink" : "text-muted hover:text-paper"}`}>{t}</button>)}</div>
    <div role="tabpanel" className="p-6 md:p-10"><h3 className="h3">{items[i][0]}</h3><p className="copy mt-5 max-w-xl">{items[i][1]}</p></div>
  </div>);
}
