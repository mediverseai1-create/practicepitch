import AuthForm from "@/components/AuthForm";
export const metadata = { title: "Create account" };
export default async function Page({ searchParams }: { searchParams: Promise<{ plan?: string }> }) {
  const { plan } = await searchParams;
  return <AuthForm mode="signup" next={["starter", "plus", "pro"].includes(plan ?? "") ? `/app/billing?plan=${plan}` : undefined} />;
}
