import Link from "next/link";
import Logo from "./Logo";
import { footer } from "./nav";

export default function Footer() {
  const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL;
  return (<footer className="border-t border-rule"><div className="wrap pt-7">
    <div className="grid gap-10 md:grid-cols-[1fr_3fr]">
      <div><Logo size={28} /><div className="mt-5 flex flex-wrap gap-2"><span className="tag">AI simulation</span><span className="tag">Call analysis</span><span className="tag">Deal intelligence</span></div></div>
      <div className="grid grid-cols-2 gap-x-6 gap-y-12 sm:grid-cols-3">{footer.map((g) => (
        <div key={g.title}><p className="mb-3 text-sm font-semibold">{g.title}</p>
          {g.links.map(([l, h]) => <Link key={h} href={h} className="block py-1.5 text-[13px] text-muted hover:text-paper">{l}</Link>)}
        </div>))}
      </div>
    </div>
    <div className="mt-12 flex flex-wrap justify-between gap-4 border-t border-rule py-7 text-xs text-muted">
      <span>© {new Date().getFullYear()} PracticePitch. All rights reserved.</span>
      <span className="flex gap-6">{email && <a href={`mailto:${email}`}>Email us</a>}<Link href="/help">Support</Link><Link href="/login">Log in</Link></span>
    </div>
  </div></footer>);
}
