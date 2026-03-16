"use client";

import { create } from "zustand";
import { authClient } from "@/lib/auth-client";

type AuthProfile = {
  id: string;
  name: string;
  email: string;
  image?: string | null;
  role?: string | null;
};

type AuthSession = {
  user: AuthProfile;
};

type LoginInput = {
  email: string;
  password: string;
};

type RegisterInput = {
  name: string;
  email: string;
  password: string;
};

type AuthStore = {
  profile: AuthProfile | null;
  isAuthenticated: boolean;
  isHydrated: boolean;
  isLoading: boolean;
  error: string | null;
  setHydratedSession: (session: AuthSession | null) => void;
  setAuthError: (message: string | null) => void;
  login: (input: LoginInput) => Promise<{ error: { message?: string } | null }>;
  register: (
    input: RegisterInput,
  ) => Promise<{ error: { message?: string } | null }>;
  logout: () => Promise<void>;
};

export const useAuthStore = create<AuthStore>((set) => ({
  profile: null,
  isAuthenticated: false,
  isHydrated: false,
  isLoading: false,
  error: null,
  setHydratedSession: (session) => {
    set({
      profile: session?.user ?? null,
      isAuthenticated: Boolean(session?.user),
      isHydrated: true,
    });
  },
  setAuthError: (message) => {
    set({ error: message });
  },
  login: async ({ email, password }) => {
    set({ isLoading: true, error: null });
    const result = await authClient.signIn.email({
      email,
      password,
      rememberMe: true,
    });

    if (result.error) {
      set({ isLoading: false, error: result.error.message ?? "Login failed." });
      return { error: result.error };
    }

    const sessionResult = await authClient.getSession();
    set({
      profile: sessionResult.data?.user ?? null,
      isAuthenticated: Boolean(sessionResult.data?.user),
      isHydrated: true,
      isLoading: false,
      error: null,
    });

    return { error: null };
  },
  register: async ({ name, email, password }) => {
    set({ isLoading: true, error: null });
    const result = await authClient.signUp.email({
      name,
      email,
      password,
    });

    if (result.error) {
      set({
        isLoading: false,
        error: result.error.message ?? "Registration failed.",
      });
      return { error: result.error };
    }

    const sessionResult = await authClient.getSession();
    set({
      profile: sessionResult.data?.user ?? null,
      isAuthenticated: Boolean(sessionResult.data?.user),
      isHydrated: true,
      isLoading: false,
      error: null,
    });

    return { error: null };
  },
  logout: async () => {
    set({ isLoading: true, error: null });
    await authClient.signOut();
    set({
      profile: null,
      isAuthenticated: false,
      isHydrated: true,
      isLoading: false,
      error: null,
    });
  },
}));
