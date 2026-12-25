import { postPath, type ContentKind } from "@/lib/articles/sections";
import { getPosts, formatPostDate } from "@/lib/db/articles";
import { getAnimals, getComparisons, animalPath, comparePath } from "@/lib/db/knowledge";
import { safe } from "@/lib/cache/safe";

type Card = { id: string; href: string; title: string; excerpt: string; image: string | null; alt: string; meta: string };
type Row = { key: string; title: string; sub: string; href: string; cards: Card[] };

export async function HomeArticles({ locale }: { locale: "ar" | "en" }) {
  const ar = locale === "ar";
  const prefix = ar ? "" : "/en";
  const postRow = async (kind: ContentKind, title: string, sub: string, path: string): Promise<Row> => {
    const res = await safe(`home row ${kind}`, () => getPosts(locale, 1, 10, kind));
    const cards = res.error ? [] : res.data.posts.map((p) => ({
      id: p.id, href: postPath(locale, p.content_kind, p.slug), title: p.title, excerpt: p.excerpt,
      image: p.media?.public_url ?? null, alt: p.featured_image_alt ?? p.title,
      meta: [p.category ? (ar ? p.category.name_ar : p.category.name_en) : "", p.published_at ? formatPostDate(p.published_at, locale) : ""].filter(Boolean).join(" · "),
    }));
    return { key: kind, title, sub, href: `${prefix}${path}`, cards };
  };

  const [legends, articles, events, endangered, extinct, animalsRes, compareRes] = await Promise.all([
    postRow("legend", ar ? "تحقيقات الواحد من نوعه" : "One-of-One Investigations", ar ? "حيوانات بعينها عُرفت بالاسم ووُثّقت حياتها" : "Named individual animals whose lives were documented", "/legends"),
    postRow("article", ar ? "المقالات والتحقيقات" : "Articles & Investigations", ar ? "مقالات طويلة عن سلوك الحيوان والبيئة والحفاظ" : "Long-form pieces on behaviour, ecology and conservation", "/blog"),
    postRow("event", ar ? "أحداث الحياة البرية" : "Wildlife Events", ar ? "أحداث موثقة بتواريخها ومواقعها" : "Documented events with dates and places", "/events"),
    postRow("endangered", ar ? "مهددة بالانقراض" : "Endangered", ar ? "أنواع على الحافة وما يجري لحمايتها" : "Species on the edge, and the fight to save them", "/endangered"),
    postRow("extinct", ar ? "منقرضة" : "Extinct", ar ? "أنواع اختفت من الأرض: متى وكيف ولماذا" : "Species lost from Earth: when, how and why", "/extinct"),
    safe("home row animals", () => getAnimals(locale, { page: 1, pageSize: 10 })),
    safe("home row compare", () => getComparisons(locale, { page: 1, pageSize: 10 })),
  ]);

  const animals: Row = {
    key: "animals", title: ar ? "موسوعة الحيوانات" : "Animal Encyclopedia",
    sub: ar ? "ملفات الأنواع: التصنيف والموطن والسلوك وحالة الحفظ" : "Species profiles: taxonomy, habitat, behaviour, conservation",
    href: `${prefix}/animals`,
    cards: animalsRes.error ? [] : animalsRes.data.animals.map((a) => ({
      id: a.id, href: animalPath(locale, a.translated_slug), title: a.common_name, excerpt: a.summary,
      image: a.media?.public_url ?? null, alt: a.image_alt ?? a.common_name,
      meta: [a.scientific_name ?? "", a.conservation_status ?? ""].filter(Boolean).join(" · "),
    })),
  };
  const compare: Row = {
    key: "compare", title: ar ? "المقارنات" : "Comparisons",
    sub: ar ? "مواجهات مباشرة بين نوعين، الأرقام جنبًا إلى جنب" : "Head-to-head species matchups, numbers side by side",
    href: `${prefix}/compare`,
    cards: compareRes.error ? [] : compareRes.data.comparisons.map((c) => ({
      id: c.id, href: comparePath(locale, c.translated_slug), title: c.title, excerpt: c.summary,
      image: c.media?.public_url ?? null, alt: c.image_alt ?? c.title, meta: "",
    })),
  };

  const rows = [legends, articles, animals, compare, events, endangered, extinct].filter((r) => r.cards.length > 2);
  if (!rows.length) return null;

  const t = ar
    ? { kicker: "كل أقسام فاونا تيفي", title: "البرية كلها… قسمًا فوق قسم", sub: "كل قسم في صف — اسحب وتصفّح، ثم ادخل.", all: "افتح القسم" }
    : { kicker: "Every FaunaTV Section", title: "The whole wild, section upon section", sub: "One row per section — scroll through and dive in.", all: "Open section" };

  const card = (c: Card) => (
    <a key={c.id} href={c.href}
      className="group relative w-[17rem] shrink-0 overflow-hidden rounded-[1.75rem] border border-edge bg-white/[0.03] shadow-[0_24px_60px_-24px_rgba(0,0,0,0.9)] transition duration-500 hover:-translate-y-2 hover:border-accent-gold/60 md:w-[20rem]">
      {c.image && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={c.image} alt={c.alt} className="h-40 w-full object-cover opacity-85 transition duration-700 group-hover:scale-110 group-hover:opacity-100" loading="lazy" />
      )}
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-accent-gold/70 to-transparent opacity-0 transition group-hover:opacity-100" />
      <div className="p-5">
        {c.meta && <p className="text-[11px] font-black uppercase tracking-wider text-accent-gold">{c.meta}</p>}
        <h3 className="mt-2 line-clamp-2 font-heading text-lg font-black leading-snug text-white transition group-hover:text-accent-gold">{c.title}</h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-neutral-400">{c.excerpt}</p>
      </div>
    </a>
  );

  return (
    <section className="relative w-full overflow-hidden py-16 md:py-24" aria-label={t.title}>
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent-gold/50 to-transparent" />
      <header className="mx-auto mb-12 max-w-4xl px-6 text-center md:mb-16">
        <p className="text-xs font-black uppercase tracking-[0.35em] text-accent-gold">{t.kicker}</p>
        <h2 className="mt-4 font-heading text-4xl font-black leading-tight text-white md:text-6xl">{t.title}</h2>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-neutral-400 md:text-lg">{t.sub}</p>
      </header>

      <div className="space-y-12 md:space-y-16">
        {rows.map((row) => (
          <div key={row.key}>
            <div className="mx-auto mb-5 flex max-w-7xl flex-wrap items-end justify-between gap-3 px-6">
              <div>
                <h3 className="font-heading text-2xl font-black text-white md:text-3xl">{row.title}</h3>
                <p className="mt-1 text-sm text-neutral-400">{row.sub}</p>
              </div>
              <a href={row.href} className="rounded-full border border-accent-gold/50 bg-accent-gold/10 px-5 py-2 text-xs font-black text-accent-gold transition hover:bg-accent-gold hover:text-black">
                {t.all} {ar ? "←" : "→"}
              </a>
            </div>
            <div className="scrollbar-none flex gap-5 overflow-x-auto px-6 pt-2 pb-4">
              {row.cards.map(card)}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
