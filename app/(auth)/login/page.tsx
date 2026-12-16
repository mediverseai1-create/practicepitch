import AuthForm from "@/components/AuthForm";
export const metadata = { title: "Log in" };
export default async function Page({ searchParams }: { searchParams: Promise<{ next?: string; confirmed?: string }> }) {
  const { next, confirmed } = await searchParams;
  return <AuthForm mode="login" next={next} info={confirmed ? "If you just confirmed your email, log in to continue." : undefined} />;
}
