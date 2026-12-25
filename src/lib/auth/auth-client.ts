import { supabase } from "@/lib/supabase/client";
import type {
  ForgotPasswordValues,
  LoginValues,
  RegisterValues,
  ResetPasswordValues,
} from "@/lib/schemas/auth";

export async function signIn({ email, password }: LoginValues): Promise<void> {
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) throw error;
  // Only stamps admin accounts. A failure here must not fail the login.
  await supabase.rpc("touch_admin_last_login");
}

/** Resolves to true when the account is active at once, false when it waits for email confirmation. */
export async function signUp(values: RegisterValues): Promise<boolean> {
  const { data, error } = await supabase.auth.signUp({
    email: values.email,
    password: values.password,
    options: { data: { full_name: values.fullName, date_of_birth: values.dateOfBirth } },
  });
  if (error) throw error;
  return data.session !== null;
}

export async function requestPasswordReset({ email }: ForgotPasswordValues): Promise<void> {
  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${window.location.origin}/reset-password`,
  });
  if (error) throw error;
}

export async function updatePassword({ password }: ResetPasswordValues): Promise<void> {
  const { error } = await supabase.auth.updateUser({ password });
  if (error) throw error;
}

export async function signOut(): Promise<void> {
  await supabase.auth.signOut();
}
