"use client";

import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/hooks/auth/use-auth";

export function useProfile() {
  const { user, loading } = useAuth();
  const query = useQuery({
    queryKey: ["account", "profile", user?.id],
    enabled: user !== null,
    // Activity recorded on other pages must show up when the visitor returns here.
    staleTime: 0,
    queryFn: async () => {
      const { fetchProfile } = await import("@/lib/db/profile");
      return fetchProfile(user!);
    },
  });
  return { user, authLoading: loading, data: query.data, error: query.error };
}
