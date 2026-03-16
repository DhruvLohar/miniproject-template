import { redirect } from "next/navigation";
import { RegisterForm } from "@/components/custom/auth/register-form";
import { getServerSession } from "@/lib/auth";

export default async function RegisterPage() {
  const session = await getServerSession();

  if (session?.user) {
    redirect("/");
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-zinc-50 px-4 dark:bg-black">
      <RegisterForm />
    </main>
  );
}
