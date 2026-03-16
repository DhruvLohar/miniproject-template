"use client";

import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/auth-store";
import { Button } from "@/components/ui/button";

export function HomeGreeting() {
  const router = useRouter();
  const profile = useAuthStore((state) => state.profile);
  const logout = useAuthStore((state) => state.logout);
  const isLoading = useAuthStore((state) => state.isLoading);

  const handleLogout = async () => {
    await logout();
    router.push("/login");
    router.refresh();
  };

  return (
    <div className="flex flex-col items-center gap-4">
      <h1 className="text-3xl font-semibold text-zinc-900 dark:text-zinc-100">
        hello{profile?.name ? `, ${profile.name}` : ""}
      </h1>
      <p className="text-sm text-zinc-600 dark:text-zinc-300">{profile?.email}</p>
      <Button onClick={handleLogout} variant="outline" disabled={isLoading}>
        {isLoading ? "Signing out..." : "Logout"}
      </Button>
    </div>
  );
}
