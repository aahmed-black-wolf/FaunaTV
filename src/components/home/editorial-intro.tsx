import { SectionHeading } from "@/components/common/section-heading";
import { Link } from "@/components/ui/link";
import type { Locale } from "@/i18n/routing";

const LINKS = [
  { href: "/blog", ar: "المقالات والتحقيقات", en: "Articles & investigations" },
  { href: "/animals", ar: "موسوعة الحيوانات", en: "Animal encyclopedia" },
  { href: "/compare", ar: "مقارنات موثّقة", en: "Documented comparisons" },
  { href: "/about", ar: "من نحن وكيف نحرّر", en: "About & how we edit" },
] as const;

const COPY = {
  ar: {
    title: "قصص برية موثّقة، بالبحث والمصدر",
    body: "فاونا تيفي أرشيف بري ثنائي اللغة يُحرَّر في الإسكندرية، مصر. نوثّق أشهر الحيوانات بالاسم والتاريخ والمصدر، ونبني ملفات الأنواع من قياسات منشورة، ونكتب تحقيقات مطوّلة مصادرها مذكورة في نهاية كل مقال. ابدأ من المقالات والتحقيقات، أو تصفّح موسوعة الحيوانات، أو قارن بين الأنواع وجهًا لوجه بأرقام موثّقة — كل شيء مجاني، بالعربية والإنجليزية.",
  },
  en: {
    title: "Documented wildlife stories, researched and sourced",
    body: "FaunaTV is a bilingual wildlife archive edited in Alexandria, Egypt. We document famous individual animals by name, date and source, build species files from published measurements, and write long-form investigations whose sources are listed at the end of every article. Start with our articles and investigations, browse the animal encyclopedia, or compare species head to head on documented numbers — everything is free to read, in Arabic and English.",
  },
} as const;

export function EditorialIntro({ locale }: { locale: Locale }) {
  const copy = COPY[locale];

  return (
    <section className="page-container py-12 md:py-16">
      <div className="grid gap-5 border-t border-edge pt-10 md:grid-cols-[1fr_1.6fr] md:gap-14">
        <SectionHeading title={copy.title} scale="compact" />
        <div>
          <p className="max-w-[70ch] text-body leading-loose text-neutral-300">{copy.body}</p>
          <nav className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-body font-semibold">
            {LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="py-1 text-accent-gold underline-offset-4 hover:underline"
              >
                {link[locale]}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </section>
  );
}
