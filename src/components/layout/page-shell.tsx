import { Header } from "./header";
import { Footer } from "./footer";
import type { ChromeNav } from "@/lib/layout/chrome";

export function PageShell({
  children,
  chrome,
}: {
  children: React.ReactNode;
  chrome: ChromeNav;
}) {
  return (
    <div className="relative flex min-h-screen flex-col">
      <Header chrome={chrome} />
      {children}
      <Footer chrome={chrome} />
    </div>
  );
}
