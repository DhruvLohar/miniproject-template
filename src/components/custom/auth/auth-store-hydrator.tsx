"use client";

import { memo, useEffect } from "react";
import { authClient } from "@/lib/auth-client";
import { useAuthStore } from "@/store/auth-store";

function AuthStoreHydratorComponent() {
  const sessionState = authClient.useSession();
  const setHydratedSession = useAuthStore((state) => state.setHydratedSession);
  const setAuthError = useAuthStore((state) => state.setAuthError);

  useEffect(() => {
    if (sessionState.isPending) {
      return;
    }

    const user = sessionState.data?.user;
    if (user) {
      const role =
        "role" in user && typeof user.role === "string" ? user.role : null;
      setHydratedSession({
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          image: user.image,
          role,
        },
      });
    } else {
      setHydratedSession(null);
    }

    setAuthError(sessionState.error?.message ?? null);
  }, [
    sessionState.data,
    sessionState.error?.message,
    sessionState.isPending,
    setAuthError,
    setHydratedSession,
  ]);

  return null;
}

export const AuthStoreHydrator = memo(AuthStoreHydratorComponent);
