import { useTranslations } from "next-intl";
import { Link } from "@/components/ui/link";

export function ArticleByline() {
  const t = useTranslations("blog");
  return (
    <p className="mt-4 text-xs leading-relaxed text-neutral-500">
      {t("bylinePrefix")}{" "}
      <Link
        href="/about#editorial"
        className="font-semibold text-neutral-300 underline decoration-white/20 underline-offset-2 hover:text-accent-gold"
      >
        {t("bylineName")}
      </Link>
      {" — "}
      {t("bylineNote")}{" "}
      <Link
        href="/legal/editorial-policy"
        className="underline decoration-white/20 underline-offset-2 hover:text-accent-gold"
      >
        {t("editorialPolicyLink")}
      </Link>
    </p>
  );
}
