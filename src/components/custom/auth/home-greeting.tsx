"use client";

import { useRouter } from "next/navigation";
import { memo, useCallback, useMemo } from "react";
import { useAuthStore } from "@/store/auth-store";
import { Button } from "@/components/ui/button";

function HomeGreetingComponent() {
  const router = useRouter();
  const profile = useAuthStore((state) => state.profile);
  const logout = useAuthStore((state) => state.logout);
  const isLoading = useAuthStore((state) => state.isLoading);

  const handleLogout = useCallback(async () => {
    await logout();
    router.push("/login");
    router.refresh();
  }, [logout, router]);

  const greeting = useMemo(() => {
    return `hello${profile?.name ? `, ${profile.name}` : ""}`;
  }, [profile?.name]);

  return (
    <div className="flex flex-col items-center gap-4">
      <h1 className="text-3xl font-semibold text-zinc-900 dark:text-zinc-100">
        {greeting}
      </h1>
      <p className="text-sm text-zinc-600 dark:text-zinc-300">{profile?.email}</p>
      <Button onClick={handleLogout} variant="outline" disabled={isLoading}>
        {isLoading ? "Signing out..." : "Logout"}
      </Button>
    </div>
  );
}

export const HomeGreeting = memo(HomeGreetingComponent);
