import { notFound } from "next/navigation";
import LandingPage from "@/components/Landing";
import { industries } from "@/content/pages";

type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(industries).map((slug) => ({ slug }));
export async function generateMetadata({ params }: P) { const p = industries[(await params).slug]; return { title: p?.kicker, description: p?.lead }; }
export default async function Page({ params }: P) { const p = industries[(await params).slug]; if (!p) notFound(); return <LandingPage page={p} />; }
