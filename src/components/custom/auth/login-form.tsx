"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { memo, useCallback, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuthStore } from "@/store/auth-store";

const loginSchema = z.object({
  email: z.email("Please enter a valid email address."),
  password: z.string().min(8, "Password must be at least 8 characters."),
});

type LoginFormValues = z.infer<typeof loginSchema>;

function LoginFormComponent() {
  const router = useRouter();
  const login = useAuthStore((state) => state.login);
  const isLoading = useAuthStore((state) => state.isLoading);
  const [authError, setAuthError] = useState<string | null>(null);

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = useCallback(async (values: LoginFormValues) => {
    setAuthError(null);
    const result = await login(values);

    if (result.error) {
      setAuthError(result.error.message ?? "Invalid email or password.");
      return;
    }

    router.push("/");
    router.refresh();
  }, [login, router]);

  const submitLabel = useMemo(() => {
    return form.formState.isSubmitting || isLoading ? "Signing in..." : "Sign in";
  }, [form.formState.isSubmitting, isLoading]);

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Login</CardTitle>
      </CardHeader>
      <CardContent>
        <form className="space-y-4" onSubmit={form.handleSubmit(onSubmit)}>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              autoComplete="email"
              {...form.register("email")}
            />
            {form.formState.errors.email ? (
              <p className="text-sm text-red-500">
                {form.formState.errors.email.message}
              </p>
            ) : null}
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              autoComplete="current-password"
              {...form.register("password")}
            />
            {form.formState.errors.password ? (
              <p className="text-sm text-red-500">
                {form.formState.errors.password.message}
              </p>
            ) : null}
          </div>

          {authError ? <p className="text-sm text-red-500">{authError}</p> : null}

          <Button className="w-full" type="submit" disabled={form.formState.isSubmitting || isLoading}>
            {submitLabel}
          </Button>

          <p className="text-center text-sm text-zinc-600 dark:text-zinc-300">
            No account?{" "}
            <Link href="/register" className="font-medium underline">
              Create one
            </Link>
          </p>
        </form>
      </CardContent>
    </Card>
  );
}

export const LoginForm = memo(LoginFormComponent);
