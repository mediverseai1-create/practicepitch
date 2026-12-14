"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Logo from "./Logo";
import { resources, solutions } from "./nav";

const item = "font-mono text-[10px] font-medium uppercase tracking-wide py-2 border-b border-transparent hover:border-paper";

export default function Header() {
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const path = usePathname();
  useEffect(() => { setOpen(null); setMobile(false); }, [path]);
  useEffect(() => {
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    addEventListener("keydown", esc); return () => removeEventListener("keydown", esc);
  }, []);
  const menu = open === "Solutions" ? solutions : open === "Resources" ? resources : null;
  const drop = (name: string) => (
    <button className={`${item} ${open === name ? "!border-paper" : ""}`} aria-expanded={open === name}
      onClick={() => setOpen(open === name ? null : name)} onMouseEnter={() => setOpen(name)}>{name} ⌄</button>
  );
  return (
    <header className="sticky top-0 z-40 border-b border-rule bg-ink" onMouseLeave={() => setOpen(null)}>
      <div className="mx-auto grid h-[68px] max-w-[1330px] grid-cols-[1fr_auto] items-center px-5 lg:h-[78px] lg:grid-cols-[1fr_auto_1fr]">
        <Link href="/" aria-label="PracticePitch home"><Logo size={23} /></Link>
        <nav className="hidden items-center gap-9 lg:flex">
          {drop("Solutions")}<Link href="/pricing" className={item}>Pricing</Link>{drop("Resources")}<Link href="/enterprise" className={item}>Enterprise</Link>
        </nav>
        <div className="hidden justify-end gap-4 lg:flex">
          <Link href="/login" className="btn-line px-4">Login</Link><Link href="/book-a-demo" className="btn-solid px-4">Book a demo</Link>
        </div>
        <button className="btn-line lg:hidden" onClick={() => setMobile(!mobile)} aria-expanded={mobile}>{mobile ? "Close" : "Menu"}</button>
      </div>
      {menu && (
        <div className="absolute inset-x-0 top-full hidden border-b border-rule bg-ink lg:block">
          <div className="mx-auto grid max-w-[1000px] grid-cols-3 gap-10 px-5 py-8">
            {menu.map((g) => (
              <div key={g.title}><p className="kicker mb-4">{g.title}</p>
                {g.links.map(([l, h]) => <Link key={h} href={h} className="block py-2 text-sm text-muted hover:text-paper">{l}</Link>)}
              </div>
            ))}
          </div>
        </div>
      )}
      {mobile && (
        <div className="max-h-[calc(100vh-68px)] overflow-y-auto border-t border-rule px-5 py-6 lg:hidden">
          {[...solutions, ...resources].map((g) => (
            <details key={g.title} className="border-b border-rule py-3"><summary className="kicker cursor-pointer">{g.title}</summary>
              {g.links.map(([l, h]) => <Link key={h} href={h} className="block py-2 text-sm text-muted">{l}</Link>)}
            </details>
          ))}
          <Link href="/pricing" className="kicker block border-b border-rule py-3">Pricing</Link>
          <Link href="/enterprise" className="kicker block py-3">Enterprise</Link>
          <div className="mt-4 grid grid-cols-2 gap-3"><Link href="/login" className="btn-line">Login</Link><Link href="/book-a-demo" className="btn-solid">Book a demo</Link></div>
        </div>
      )}
    </header>
  );
}
