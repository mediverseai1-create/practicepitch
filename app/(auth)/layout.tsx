import Link from "next/link";
import Logo from "@/components/Logo";
import Waves from "@/components/Waves";
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (<main className="grid min-h-screen lg:grid-cols-2">
    <div className="flex flex-col p-6 md:p-10"><Link href="/"><Logo /></Link><div className="m-auto w-full max-w-sm py-12">{children}</div></div>
    <div className="hidden flex-col justify-center border-l border-rule p-10 lg:flex"><Waves variant="flow" className="h-72" /><p className="h3 mt-8 max-w-md font-mono uppercase">AI that trains, scores and directs every rep.</p></div>
  </main>);
}
