"use client";

import { useTranslations } from "next-intl";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { updatePassword } from "@/lib/auth/auth-client";
import { useAuthErrors } from "@/hooks/auth/use-auth-errors";
import { resetPasswordSchema } from "@/lib/schemas/auth";
import { Button, LinkButton } from "@/components/ui/button";
import { FormField, Input } from "@/components/ui/input";
import { AuthCard, AuthError } from "./auth-card";

export function ResetPasswordScreen() {
  const t = useTranslations();
  const errorText = useAuthErrors();
  const { mutate, isPending, isSuccess, error } = useMutation({ mutationFn: updatePassword });
  const { register, handleSubmit, formState } = useForm({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: { password: "" },
  });
  const { errors } = formState;
  const copy = useTranslations("auth.resetPassword");

  if (isSuccess) {
    return (
      <AuthCard eyebrow={t("brand")} title={copy("successTitle")} subtitle={copy("successMessage")}>
        <LinkButton href="/login" variant="accent" className="w-full">
          {copy("goToLogin")}
        </LinkButton>
      </AuthCard>
    );
  }

  return (
    <AuthCard eyebrow={t("brand")} title={copy("title")} subtitle={copy("subtitle")}>
      <form noValidate onSubmit={handleSubmit((values) => mutate(values))} className="space-y-4">
        <FormField label={copy("newPasswordLabel")} error={errorText(errors.password?.message)}>
          <Input
            type="password"
            autoComplete="new-password"
            aria-invalid={Boolean(errors.password)}
            {...register("password")}
          />
        </FormField>
        <AuthError message={error ? error.message || t("auth.errors.generic") : undefined} />
        <Button type="submit" variant="accent" className="w-full" disabled={isPending}>
          {isPending ? copy("submitting") : copy("submit")}
        </Button>
      </form>
    </AuthCard>
  );
}
