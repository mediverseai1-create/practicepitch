import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (<>
    <div className="flex flex-wrap items-center justify-center gap-3 border-b border-rule bg-panel px-4 py-1.5 text-[11px]">
      <span>New: build an AI buyer from a few notes about your prospect.</span>
      <Link href="/change-log" className="border border-edge px-2 py-1 font-mono text-[9px] uppercase hover:bg-bone hover:text-ink">Read the update →</Link>
    </div>
    <Header /><main>{children}</main><Footer />
  </>);
}
