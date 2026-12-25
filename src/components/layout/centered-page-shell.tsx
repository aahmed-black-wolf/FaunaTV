import { Header } from "./header";
import { Footer } from "./footer";
import { getChromeNav } from "@/lib/layout/get-chrome-nav";
import type { Locale } from "@/i18n/routing";

export async function CenteredPageShell({
  locale,
  children,
}: {
  locale: Locale;
  children: React.ReactNode;
}) {
  const chrome = await getChromeNav(locale);

  return (
    <div className="relative flex min-h-screen flex-col">
      <Header chrome={chrome} />
      <main className="flex flex-1 items-center justify-center px-4 py-32">{children}</main>
      <Footer chrome={chrome} />
    </div>
  );
}
