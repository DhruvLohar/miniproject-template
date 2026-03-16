import { redirect } from "next/navigation";
import { HomeGreeting } from "@/components/custom/auth/home-greeting";
import { getServerSession } from "@/lib/auth";

export default async function Home() {
  const session = await getServerSession();

  if (!session?.user) {
    redirect("/login");
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-zinc-50 dark:bg-black">
      <HomeGreeting />
    </main>
  );
}
