"use client";

import { useCallback } from "react";
import { authClient } from "@/lib/auth-client";

type LoginInput = {
  email: string;
  password: string;
};

export function useAuth() {
  const sessionState = authClient.useSession();

  const login = useCallback(async ({ email, password }: LoginInput) => {
    return authClient.signIn.email({
      email,
      password,
      rememberMe: true,
    });
  }, []);

  const logout = useCallback(async () => {
    return authClient.signOut();
  }, []);

  return {
    session: sessionState.data,
    isSessionPending: sessionState.isPending,
    sessionError: sessionState.error,
    login,
    logout,
  };
}
