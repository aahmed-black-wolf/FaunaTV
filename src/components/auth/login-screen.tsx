"use client";

import { useLocale, useTranslations } from "next-intl";
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { trackSecurityEvent } from "@/lib/analytics/track";
import { signIn } from "@/lib/auth/auth-client";
import { useAuthErrors } from "@/hooks/auth/use-auth-errors";
import { useDelayedRedirect } from "@/hooks/auth/use-delayed-redirect";
import { getSafeRedirectPath } from "@/lib/auth/safe-redirect";
import { loginSchema } from "@/lib/schemas/auth";
import { localizeHref } from "@/i18n/href";
import { Button } from "@/components/ui/button";
import { FormField, Input } from "@/components/ui/input";
import { Link } from "@/components/ui/link";
import { AuthCard, AuthError } from "./auth-card";
import { AuthNotice } from "./auth-notice";

function LoginForm() {
  const t = useTranslations();
  const locale = useLocale();
  const searchParams = useSearchParams();
  const errorText = useAuthErrors();
  const redirectTo = useDelayedRedirect();
  const { mutate, isPending, isSuccess, isError } = useMutation({
    mutationFn: signIn,
    onSuccess: () =>
      redirectTo(localizeHref(getSafeRedirectPath(searchParams.get("redirect"), "/"), locale)),
    // The address someone typed is personal data and stays out of analytics.
    onError: () => trackSecurityEvent("login_failed"),
  });
  const { register, handleSubmit, formState } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });
  const { errors } = formState;
  const copy = useTranslations("auth.login");
  const busy = isPending || isSuccess;

  return (
    <>
      <AuthNotice message={isSuccess ? copy("successTitle") : null} />
      <AuthCard eyebrow={t("brand")} title={copy("title")} subtitle={copy("subtitle")}>
        <form noValidate onSubmit={handleSubmit((values) => mutate(values))} className="space-y-4">
          <FormField label={copy("emailLabel")} error={errorText(errors.email?.message)}>
            <Input
              type="email"
              autoComplete="email"
              aria-invalid={Boolean(errors.email)}
              {...register("email")}
            />
          </FormField>
          <FormField label={copy("passwordLabel")} error={errorText(errors.password?.message)}>
            <Input
              type="password"
              autoComplete="current-password"
              aria-invalid={Boolean(errors.password)}
              {...register("password")}
            />
          </FormField>
          <AuthError message={isError ? t("auth.errors.invalidCredentials") : undefined} />
          <Button type="submit" variant="accent" className="w-full" disabled={busy}>
            {busy ? copy("submitting") : copy("submit")}
          </Button>
        </form>
        <div className="mt-6 flex items-center justify-between text-xs text-neutral-400">
          <Link href="/forgot-password" className="transition-colors duration-300 hover:text-accent-gold">
            {copy("forgotPassword")}
          </Link>
          <span>
            {copy("noAccount")}{" "}
            <Link href="/register" className="font-semibold text-accent-gold hover:text-accent-gold-bright">
              {copy("registerLink")}
            </Link>
          </span>
        </div>
      </AuthCard>
    </>
  );
}

export function LoginScreen() {
  return (
    <Suspense fallback={null}>
      <LoginForm />
    </Suspense>
  );
}
