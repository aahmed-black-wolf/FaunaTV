export function EditorialIntro({ locale }: { locale: "ar" | "en" }) {
  const links = [
    { href: "/blog", ar: "المقالات والتحقيقات", en: "Articles & investigations" },
    { href: "/animals", ar: "موسوعة الحيوانات", en: "Animal encyclopedia" },
    { href: "/compare", ar: "مقارنات موثّقة", en: "Documented comparisons" },
    { href: "/about", ar: "من نحن وكيف نحرّر", en: "About & how we edit" },
  ];
  const pillars =
    locale === "en"
      ? [
          { title: "By name & date", text: "Famous individual animals, documented" },
          { title: "Published measurements", text: "Species files built on real numbers" },
          { title: "Sources listed", text: "At the end of every investigation" },
        ]
      : [
          { title: "بالاسم والتاريخ", text: "أشهر الحيوانات موثّقة فردًا فردًا" },
          { title: "قياسات منشورة", text: "ملفات أنواع مبنية على أرقام حقيقية" },
          { title: "المصادر مذكورة", text: "في نهاية كل تحقيق" },
        ];

  return (
    <section className="relative mx-auto w-full max-w-6xl px-6 pb-20 pt-16 md:px-10">
      <div className="pointer-events-none absolute inset-x-10 top-8 h-40 glow-gold opacity-60" />
      <div className="relative overflow-hidden rounded-[2rem] border border-accent-gold/25 bg-gradient-to-b from-white/[0.055] via-black/40 to-black/70 px-6 py-12 text-center shadow-[0_40px_120px_rgba(0,0,0,0.55)] md:px-14 md:py-16">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent-gold/80 to-transparent" />
        <p className="text-[11px] font-bold uppercase tracking-[0.45em] text-accent-gold/90">
          {locale === "en" ? "✦ The FaunaTV Manifesto ✦" : "✦ بيان فاونا تيفي ✦"}
        </p>
        <h2 className="mx-auto mt-5 max-w-3xl font-heading text-3xl font-black leading-tight text-white md:text-5xl">
          {locale === "en"
            ? "Documented wildlife stories, researched and sourced"
            : "قصص برية موثّقة، بالبحث والمصدر"}
        </h2>
        <div className="mx-auto mt-6 flex items-center justify-center gap-3 text-accent-gold">
          <span className="h-px w-16 bg-gradient-to-r from-transparent to-accent-gold/70" />
          <span className="text-sm">◆</span>
          <span className="h-px w-16 bg-gradient-to-l from-transparent to-accent-gold/70" />
        </div>
        <p className="mx-auto mt-6 max-w-3xl text-sm leading-[2] text-neutral-300 md:text-base">
          {locale === "en"
            ? "FaunaTV is a bilingual wildlife archive edited in Alexandria, Egypt. We document famous individual animals by name, date and source, build species files from published measurements, and write long-form investigations whose sources are listed at the end of every article. Start with our articles and investigations, browse the animal encyclopedia, or compare species head to head on documented numbers — everything is free to read, in Arabic and English."
            : "فاونا تيفي أرشيف بري ثنائي اللغة يُحرَّر في الإسكندرية، مصر. نوثّق أشهر الحيوانات بالاسم والتاريخ والمصدر، ونبني ملفات الأنواع من قياسات منشورة، ونكتب تحقيقات مطوّلة مصادرها مذكورة في نهاية كل مقال. ابدأ من المقالات والتحقيقات، أو تصفّح موسوعة الحيوانات، أو قارن بين الأنواع وجهًا لوجه بأرقام موثّقة — كل شيء مجاني، بالعربية والإنجليزية."}
        </p>
        <div className="mx-auto mt-10 grid max-w-3xl gap-3 sm:grid-cols-3">
          {pillars.map((pillar) => (
            <div
              key={pillar.title}
              className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-5"
            >
              <p className="font-heading text-base font-black text-accent-gold">{pillar.title}</p>
              <p className="mt-1 text-xs leading-relaxed text-neutral-400">{pillar.text}</p>
            </div>
          ))}
        </div>
        <nav className="mt-10 flex flex-wrap justify-center gap-3 text-sm font-semibold">
          {links.map((item) => (
            <a
              key={item.href}
              href={`${locale === "en" ? "/en" : ""}${item.href}`}
              className="rounded-full border border-accent-gold/30 bg-accent-gold/[0.06] px-5 py-2.5 text-neutral-200 transition-all hover:border-accent-gold/70 hover:bg-accent-gold/15 hover:text-accent-gold"
            >
              {locale === "en" ? item.en : item.ar}
            </a>
          ))}
        </nav>
      </div>
    </section>
  );
}
