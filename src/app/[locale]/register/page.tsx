import type { Metadata } from "next";
import { RegisterScreen } from "@/components/auth/register-screen";
import { CenteredPageShell } from "@/components/layout/centered-page-shell";
import { resolveLocale } from "@/i18n/resolve-locale";
import { utilityPageMetadata } from "@/lib/seo/utility-page";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  return utilityPageMetadata(resolveLocale((await params).locale), "register", "/register");
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  return (
    <CenteredPageShell locale={resolveLocale((await params).locale)}>
      <RegisterScreen />
    </CenteredPageShell>
  );
}
