import type { User } from "@supabase/supabase-js";
import { create } from "zustand";
import { hasAuthCookie } from "@/lib/auth/session-cookie";

type AuthStore = { user: User | null; loading: boolean };

export const useAuthStore = create<AuthStore>(() => ({ user: null, loading: true }));

let started = false;

/**
 * Subscribes once per page load, whatever the number of components that ask for the user.
 * Visitors without a session cookie never download the Supabase client.
 */
export function startAuthSync(): void {
  if (started) return;
  if (!hasAuthCookie()) {
    if (useAuthStore.getState().loading) useAuthStore.setState({ loading: false });
    return;
  }
  started = true;
  useAuthStore.setState({ loading: true });

  void import("@/lib/supabase/client")
    .then(async ({ supabase }) => {
      supabase.auth.onAuthStateChange((_event, session) => {
        useAuthStore.setState({ user: session?.user ?? null, loading: false });
      });
      const { data } = await supabase.auth.getUser();
      useAuthStore.setState({ user: data.user, loading: false });
    })
    .catch(() => {
      started = false;
      useAuthStore.setState({ user: null, loading: false });
    });
}
