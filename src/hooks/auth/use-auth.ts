"use client";

import { useEffect } from "react";
import { startAuthSync, useAuthStore } from "@/state/auth/auth-state";

export function useAuth() {
  const user = useAuthStore((state) => state.user);
  const loading = useAuthStore((state) => state.loading);

  useEffect(startAuthSync, []);

  return { user, loading };
}
