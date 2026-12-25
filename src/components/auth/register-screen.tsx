"use client";

import { useLocale, useTranslations } from "next-intl";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { signUp } from "@/lib/auth/auth-client";
import { useAuthErrors } from "@/hooks/auth/use-auth-errors";
import { useDelayedRedirect } from "@/hooks/auth/use-delayed-redirect";
import { registerSchema } from "@/lib/schemas/auth";
import { LegalConsent } from "@/components/legal/legal-consent";
import { localizeHref } from "@/i18n/href";
import { Button } from "@/components/ui/button";
import { FormField, Input } from "@/components/ui/input";
import { Link } from "@/components/ui/link";
import { AuthCard, AuthError } from "./auth-card";
import { AuthNotice } from "./auth-notice";

export function RegisterScreen() {
  const t = useTranslations();
  const locale = useLocale();
  const errorText = useAuthErrors();
  const redirectTo = useDelayedRedirect();
  const { mutate, data: isActive, isPending, isSuccess, error } = useMutation({
    mutationFn: signUp,
    onSuccess: () => redirectTo(localizeHref("/", locale)),
  });
  const { control, register, handleSubmit, formState } = useForm({
    resolver: zodResolver(registerSchema),
    defaultValues: { fullName: "", dateOfBirth: "", email: "", password: "", consent: false },
  });
  const { errors } = formState;
  const copy = useTranslations("auth.register");
  const busy = isPending || isSuccess;
  const notice = isActive ? copy("createdBanner") : copy("createdConfirmBanner");

  return (
    <>
      <AuthNotice message={isSuccess ? notice : null} />
      <AuthCard eyebrow={t("brand")} title={copy("title")} subtitle={copy("subtitle")}>
        <form noValidate onSubmit={handleSubmit((values) => mutate(values))} className="space-y-4">
          <FormField label={copy("fullNameLabel")} error={errorText(errors.fullName?.message)}>
            <Input
              type="text"
              autoComplete="name"
              aria-invalid={Boolean(errors.fullName)}
              {...register("fullName")}
            />
          </FormField>
          <FormField label={copy("dateOfBirthLabel")} error={errorText(errors.dateOfBirth?.message)}>
            <Input
              type="date"
              dir="ltr"
              autoComplete="bday"
              aria-invalid={Boolean(errors.dateOfBirth)}
              {...register("dateOfBirth")}
            />
          </FormField>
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
              autoComplete="new-password"
              aria-invalid={Boolean(errors.password)}
              {...register("password")}
            />
          </FormField>
          <Controller
            control={control}
            name="consent"
            render={({ field }) => (
              <LegalConsent
                id="register-consent"
                checked={field.value}
                onChange={field.onChange}
                showError={Boolean(errors.consent)}
              />
            )}
          />
          <AuthError message={error ? error.message || t("auth.errors.generic") : undefined} />
          <Button type="submit" variant="accent" className="w-full" disabled={busy}>
            {busy ? copy("submitting") : copy("submit")}
          </Button>
        </form>
        <p className="mt-6 text-center text-xs text-neutral-400">
          {copy("hasAccount")}{" "}
          <Link href="/login" className="font-semibold text-accent-gold hover:text-accent-gold-bright">
            {copy("loginLink")}
          </Link>
        </p>
      </AuthCard>
    </>
  );
}
