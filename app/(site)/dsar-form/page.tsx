import LeadForm from "@/components/LeadForm";
export const metadata = { title: "Data access request" };
export default function Dsar() {
  return (<section className="wrap grid gap-12 py-20 lg:grid-cols-2"><div><p className="kicker mb-6">Privacy</p><h1 className="h1">Data access request</h1><p className="lead mt-6 max-w-md">Ask for a copy, correction or deletion of your personal data. We may need to verify your identity before acting.</p></div><LeadForm kind="dsar" /></section>);
}
