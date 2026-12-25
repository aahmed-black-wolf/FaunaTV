"use client";

import { useRouter } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";
import { signOut } from "@/lib/auth/auth-client";

export function useLogout(): () => Promise<void> {
  const router = useRouter();
  const queryClient = useQueryClient();
  return async () => {
    await signOut();
    // Admin data must not stay in memory for the next person on this browser.
    queryClient.clear();
    router.replace("/login");
  };
}
