import { Buttons, Cta, Faq, PageHero } from "./ui";
import { ActivateMock, LibraryMock, PerformMock, PracticeMock } from "./Mockups";
import type { Landing } from "@/content/pages";

const mocks = [<LibraryMock key="l" />, <PracticeMock key="p" />, <PerformMock key="r" />, <ActivateMock key="a" />];

export default function LandingPage({ page }: { page: Landing }) {
  return (<>
    <PageHero kicker={page.kicker} title={page.title} lead={page.lead}><Buttons primary={["Try it free", "/signup"]} secondary={["Book a demo", "/book-a-demo"]} /><p className="mt-4 text-xs text-muted">No card needed for the free plan.</p></PageHero>
    <div className="wrap">{page.rows.map(([t, d], i) => (
      <section key={t} className="grid items-center gap-10 border-t border-rule py-14 lg:grid-cols-2">
        <div className={i % 2 ? "lg:order-2" : ""}><p className="kicker mb-4">0{i + 1}</p><h2 className="h3 max-w-md">{t}</h2><p className="copy mt-5 max-w-md">{d}</p></div>
        <div className="min-w-0">{mocks[i % 4]}</div>
      </section>))}</div>
    <Faq items={page.faq} /><Cta title={"Ready to try\nan AI roleplay?"} />
  </>);
}
