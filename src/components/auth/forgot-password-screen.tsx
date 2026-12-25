"use client";

import { useTranslations } from "next-intl";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { requestPasswordReset } from "@/lib/auth/auth-client";
import { useAuthErrors } from "@/hooks/auth/use-auth-errors";
import { forgotPasswordSchema } from "@/lib/schemas/auth";
import { Button, LinkButton } from "@/components/ui/button";
import { FormField, Input } from "@/components/ui/input";
import { Link } from "@/components/ui/link";
import { AuthCard, AuthError } from "./auth-card";

export function ForgotPasswordScreen() {
  const t = useTranslations();
  const errorText = useAuthErrors();
  const { mutate, isPending, isSuccess, isError } = useMutation({
    mutationFn: requestPasswordReset,
  });
  const { register, handleSubmit, formState } = useForm({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { email: "" },
  });
  const { errors } = formState;
  const copy = useTranslations("auth.forgotPassword");

  if (isSuccess) {
    return (
      <AuthCard eyebrow={t("brand")} title={copy("sentTitle")} subtitle={copy("sentMessage")}>
        <LinkButton href="/login" variant="ghost" className="w-full">
          {copy("backToLogin")}
        </LinkButton>
      </AuthCard>
    );
  }

  return (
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
        <AuthError message={isError ? t("auth.errors.generic") : undefined} />
        <Button type="submit" variant="accent" className="w-full" disabled={isPending}>
          {isPending ? copy("submitting") : copy("submit")}
        </Button>
        <Link
          href="/login"
          className="block text-center text-xs text-neutral-400 transition-colors duration-300 hover:text-accent-gold"
        >
          {copy("backToLogin")}
        </Link>
      </form>
    </AuthCard>
  );
}
