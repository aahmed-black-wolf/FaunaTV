import type { LegalDoc } from "@/lib/legal/types";

export const editorialPolicy: LegalDoc = {
  slug: "editorial-policy",
  group: "transparency",
  updated: "2026-08-07",
  related: ["ai-policy", "disclaimer", "advertising-policy", "community-guidelines"],
  content: {
    ar: {
      title: "السياسة التحريرية",
      short: "السياسة التحريرية",
      summary:
        "كيف نختار قصص الأساطير ونتحقق منها، وكيف نفرّق بين الموثّق والمرجّح، وكيف نصحّح أخطاءنا علنًا — واستقلال التحرير عن الإعلانات.",
      keywords: ["السياسة التحريرية", "التحقق", "المصادر", "التصحيحات", "فاونا تيفي"],
      sections: [
        {
          id: "mission",
          heading: "1. ما نحاول فعله",
          blocks: [
            {
              kind: "p",
              text: "نوثّق سير حيوانات برية حقيقية بالاسم والتاريخ والمكان، ونرويها بأسلوب سينمائي. الأسلوب وسيلة لجعل التاريخ الطبيعي مقروءًا — لا رخصة للتزيين على حساب الدقة.",
            },
          ],
        },
        {
          id: "sourcing",
          heading: "2. المصادر",
          blocks: [
            {
              kind: "p",
              text: "نبني كل صفحة على مصادر يمكن تتبّعها، مرتّبة حسب الوزن:",
            },
            {
              kind: "list",
              ordered: true,
              items: [
                "الدراسات المحكّمة وبيانات مشاريع البحث الميداني طويلة الأمد.",
                "سجلات المحميات وتقارير الحرّاس والمنظمات المعنية بالحفاظ.",
                "الأفلام الوثائقية المنتَجة من جهات معروفة، وأرشيف المصوّرين الميدانيين.",
                "التغطية الصحفية الموثوقة المعاصرة للحدث.",
              ],
            },
            {
              kind: "p",
              text: "لا نبني واقعة على منشور اجتماعي وحيد أو على رواية غير منسوبة. وحين يكون المصدر الوحيد المتاح ضعيفًا، نقول ذلك في الصفحة بدل حذف السياق أو تضخيمه.",
            },
          ],
        },
        {
          id: "verification",
          heading: "3. التحقق ودرجات اليقين",
          blocks: [
            {
              kind: "p",
              text: "كثير من قصص الحياة البرية لا تحتمل يقينًا كاملًا: هوية فرد قد تُرجَّح من علامات، وتاريخ نفوق قد يُقدَّر بأسابيع. لذلك نميّز صراحةً:",
            },
            {
              kind: "definitions",
              items: [
                { term: "موثّق", text: "مثبت في مصدر أوّلي يمكن الإحالة إليه." },
                { term: "مرجّح", text: "استنتاج مدعوم بأدلة لكنه غير قاطع — ونقوله بصيغة الترجيح." },
                { term: "متنازع عليه", text: "مصادر معتبرة تختلف — نعرض الروايتين بدل اختيار واحدة بصمت." },
              ],
            },
          ],
        },
        {
          id: "corrections",
          heading: "4. التصحيحات",
          blocks: [
            {
              kind: "p",
              text: "نخطئ أحيانًا. حين يثبت الخطأ نصحّحه بلا تأخير، ولا نحذف الأثر بصمت: تُحدَّث الصفحة ويُسجَّل تاريخ التحديث.",
            },
            {
              kind: "p",
              text: "أبلِغنا عن أي خطأ على {{support}} — رابط الصفحة، والعبارة موضع الخطأ، والمصدر الذي يدعم التصحيح إن وُجد. نردّ {{supportTime}}.",
            },
          ],
        },
        {
          id: "conservation",
          heading: "5. مسؤولية الحفاظ",
          blocks: [
            {
              kind: "list",
              items: [
                "نحجب أو نُعمّم مواقع الأنواع المهددة حتى لو وردت في مصدر منشور.",
                "لا نعرض القسوة على الحيوان كمادة إثارة، ونعرض الافتراس بوصفه سلوكًا بيئيًا لا دراما أخلاقية.",
                "لا ننسب نوايا بشرية إلى حيوان كأنها حقيقة مثبتة، وإن استخدمنا لغة سردية.",
                "نُسمّي التهديدات البشرية حين تكون جزءًا من القصة، دون تحويل الصفحة إلى منبر سياسي.",
              ],
            },
          ],
        },
        {
          id: "independence",
          heading: "6. الاستقلال عن الإعلانات",
          blocks: [
            {
              kind: "p",
              text: "لا يؤثر أي معلن في اختيار ما نوثّقه أو في صياغته. الإعلانات تُعرض آليًا من شبكات خارجية، ولا نبيع تغطية تحريرية. أي محتوى مموّل — إن وُجد مستقبلًا — سيُوسم بوضوح. راجع [[advertising-policy]].",
            },
          ],
        },
      ],
    },
    en: {
      title: "Editorial Policy",
      short: "Editorial Policy",
      summary:
        "How we select and verify legend stories, how we distinguish the documented from the inferred, how we correct our errors in the open — and the wall between editorial and advertising.",
      keywords: ["editorial policy", "verification", "sourcing", "corrections", "FaunaTV"],
      sections: [
        {
          id: "mission",
          heading: "1. What we are trying to do",
          blocks: [
            {
              kind: "p",
              text: "We document the lives of real wild animals by name, date and place, and tell them cinematically. The style is a means of making natural history readable — not a licence to embellish at the expense of accuracy.",
            },
          ],
        },
        {
          id: "sourcing",
          heading: "2. Sources",
          blocks: [
            { kind: "p", text: "Every page is built on traceable sources, weighted in this order:" },
            {
              kind: "list",
              ordered: true,
              items: [
                "Peer-reviewed studies and data from long-running field research projects.",
                "Reserve records, ranger reports and conservation-organisation publications.",
                "Documentary films from established producers, and field photographers' archives.",
                "Credible journalism contemporaneous with the event.",
              ],
            },
            {
              kind: "p",
              text: "We do not build a fact on a single social post or an unattributed account. Where the only available source is weak, we say so on the page rather than dropping the context or inflating it.",
            },
          ],
        },
        {
          id: "verification",
          heading: "3. Verification and degrees of certainty",
          blocks: [
            {
              kind: "p",
              text: "Many wildlife stories do not admit full certainty: an individual's identity may be inferred from markings, a date of death estimated to within weeks. So we mark the difference explicitly:",
            },
            {
              kind: "definitions",
              items: [
                { term: "Documented", text: "Established in a primary source we can point to." },
                { term: "Inferred", text: "A conclusion supported by evidence but not conclusive — and stated as such." },
                { term: "Disputed", text: "Credible sources disagree — we present both accounts rather than silently picking one." },
              ],
            },
          ],
        },
        {
          id: "corrections",
          heading: "4. Corrections",
          blocks: [
            {
              kind: "p",
              text: "We get things wrong sometimes. When an error is established we correct it without delay, and we do not quietly erase the trace: the page is updated and the update date recorded.",
            },
            {
              kind: "p",
              text: "Report an error to {{support}} — the page link, the passage at issue, and the source supporting the correction if you have one. We respond {{supportTime}}.",
            },
          ],
        },
        {
          id: "conservation",
          heading: "5. Conservation responsibility",
          blocks: [
            {
              kind: "list",
              items: [
                "We withhold or generalise the locations of endangered species even where a published source gives them.",
                "We do not present cruelty to animals as spectacle, and we present predation as ecological behaviour rather than moral drama.",
                "We do not attribute human intent to an animal as established fact, even while using narrative language.",
                "We name human threats where they are part of the story, without turning a page into a political platform.",
              ],
            },
          ],
        },
        {
          id: "independence",
          heading: "6. Independence from advertising",
          blocks: [
            {
              kind: "p",
              text: "No advertiser influences what we document or how it is written. Ads are served automatically by external networks, and we do not sell editorial coverage. Any sponsored content — should it ever exist — will be clearly labelled. See [[advertising-policy]].",
            },
          ],
        },
      ],
    },
  },
};
