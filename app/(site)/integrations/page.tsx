import Grid from "./Grid";
import { Cta, Faq } from "@/components/ui";
import { commonFaq } from "@/content/pages";

export const metadata = { title: "Integrations" };
export default function Integrations() {
  return (<><section className="wrap py-20"><div className="mb-20 grid gap-6 md:grid-cols-2"><h1 className="h1">Integrations</h1><p className="lead max-w-md">Use PracticePitch beside the tools you already run. Today this works through file import and export; there are no direct API connections yet. Product names belong to their owners.</p></div><Grid /></section><Faq items={commonFaq} /><Cta /></>);
}
