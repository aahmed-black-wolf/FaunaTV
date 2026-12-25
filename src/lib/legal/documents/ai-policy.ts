import type { LegalDoc } from "@/lib/legal/types";

export const aiPolicy: LegalDoc = {
  slug: "ai-policy",
  group: "transparency",
  updated: "2026-08-07",
  related: ["editorial-policy", "copyright", "privacy", "terms-of-use"],
  content: {
    ar: {
      title: "سياسة استخدام الذكاء الاصطناعي",
      short: "سياسة الذكاء الاصطناعي",
      summary:
        "أين تستخدم فاونا تيفي الذكاء الاصطناعي بالضبط وأين ترفض استخدامه، وكيف يراجع البشر مخرجاته، وموقفنا من استخراج محتوانا لتدريب النماذج.",
      keywords: ["الذكاء الاصطناعي", "الترجمة الآلية", "تدريب النماذج", "الشفافية", "فاونا تيفي"],
      sections: [
        {
          id: "principle",
          heading: "1. المبدأ",
          blocks: [
            {
              kind: "p",
              text: "هذا أرشيف يوثّق حيوانات حقيقية عاشت فعلًا. قيمته كلها في أن ما يُقرأ هنا حدث. لذلك قاعدتنا الحاكمة: **الذكاء الاصطناعي أداة لغوية، لا مصدر للوقائع.**",
            },
            {
              kind: "note",
              tone: "warning",
              title: "ما لن نفعله أبدًا",
              text: "لن نستخدم الذكاء الاصطناعي لتوليد واقعة أو حدث أو تاريخ أو اسم حيوان لم يوثّقه مصدر بشري. الحدث المُختلَق في أرشيف تاريخ طبيعي لا يمكن تمييزه عن السجل الحقيقي بعد سنوات، ثم ينتشر.",
            },
          ],
        },
        {
          id: "where-we-use-it",
          heading: "2. أين نستخدمه فعليًا",
          blocks: [
            {
              kind: "definitions",
              items: [
                {
                  term: "الترجمة والتوطين",
                  text: "الاستخدام الوحيد المُفعَّل اليوم. النص التحريري يُكتب بالعربية أولًا، ويُستخدم نموذج Gemini Flash من Google لصياغة مسودة إنجليزية بأسلوب وثائقي. تظهر المسودة في لوحة التحرير ولا تُنشر قبل أن يقبلها محرر بشري.",
                },
                {
                  term: "الصياغة والتحرير",
                  text: "قد نستخدم مساعدة آلية لتحسين صياغة نص كتبه بشر بالفعل — تقصير جملة، تصحيح إملاء. الوقائع تبقى كما أثبتها المحرر.",
                },
                {
                  term: "التصفية الآلية",
                  text: "قد نستخدم فلاتر آلية للكشف المبدئي عن السبام والمحتوى المخالف الواضح. أي قرار بإزالة أو تقييد يمرّ بمراجعة بشرية — راجع [[community-guidelines]].",
                },
              ],
            },
          ],
        },
        {
          id: "where-we-dont",
          heading: "3. أين نرفض استخدامه",
          blocks: [
            {
              kind: "list",
              items: [
                "**توليد الوقائع:** لا حدث ولا تاريخ ولا نسب ولا سبب وفاة ولا اسم حيوان من نموذج.",
                "**توليد الصور:** لا صور مولّدة لحيوانات حقيقية. كل صورة في الأرشيف صورة التُقطت لكائن حقيقي.",
                "**توليد الفيديو:** لا مشاهد تركيبية تُعرض كتوثيق.",
                "**انتحال شهادة:** لا اقتباسات منسوبة إلى باحث أو حارس محمية لم يقلها.",
                "**قرارات آلية بحتة** ذات أثر قانوني على مستخدم.",
              ],
            },
          ],
        },
        {
          id: "human-review",
          heading: "4. المراجعة البشرية",
          blocks: [
            {
              kind: "p",
              text: "كل مخرَج آلي يمرّ بمحرر بشري قبل النشر. المحرر مسؤول عن النص المنشور بالكامل، سواء صاغه بنفسه أو قبِل مسودة آلية — لا يُعفى أحد بحجة أن «النموذج كتبها».",
            },
            {
              kind: "p",
              text: "وحين يخطئ نص مترجم آليًا في نقل معنى، فذلك خطأ تحريري نصحّحه ونوثّقه وفق [[editorial-policy]] مثل أي خطأ آخر.",
            },
          ],
        },
        {
          id: "your-data",
          heading: "5. بياناتك ونماذج الذكاء الاصطناعي",
          blocks: [
            {
              kind: "p",
              text: "لا نُرسل بياناتك الشخصية إلى أي نموذج ذكاء اصطناعي. ما يُرسَل إلى مزوّد النموذج هو نص تحريري مُعدّ للنشر العلني، من لوحة الإدارة، ولا يحتوي على بيانات مستخدمين.",
            },
            {
              kind: "p",
              text: "لا نستخدم محتوى المستخدمين ولا سجلات الاستخدام لتدريب نماذج، ولا نبيعها لجهة تفعل ذلك. راجع [[privacy]].",
            },
          ],
        },
        {
          id: "training-on-our-content",
          heading: "6. تدريب النماذج على محتوانا",
          blocks: [
            {
              kind: "p",
              text: "لا نأذن باستخراج محتوى فاونا تيفي — نصًا أو صورًا أو بيانات — لتدريب نماذج ذكاء اصطناعي أو لبناء مجموعات بيانات، سواء تجارية أو بحثية، دون إذن كتابي صريح.",
            },
            {
              kind: "p",
              text: "هذا الرفض يشمل الزحف الآلي الذي يتجاوز ما يسمح به ملف robots.txt المنشور. طلبات الاستخدام البحثي المشروع مرحّب بها عبر {{copyright}} وتُدرس حالة بحالة.",
            },
          ],
        },
        {
          id: "future",
          heading: "7. مستقبلًا",
          blocks: [
            {
              kind: "p",
              text: "إذا وسّعنا استخدام الذكاء الاصطناعي — بحث دلالي، توصيات، تلخيص — سنحدّث هذه الوثيقة قبل التفعيل، ونضع علامة واضحة على أي مخرَج آلي يظهر للقارئ مباشرةً.",
            },
            { kind: "contact", email: "legal", label: "أسئلة حول استخدامنا للذكاء الاصطناعي" },
          ],
        },
      ],
    },
    en: {
      title: "AI Usage Policy",
      short: "AI Usage Policy",
      summary:
        "Exactly where FaunaTV uses artificial intelligence and where it refuses to, how humans review every output, and our position on our content being scraped to train models.",
      keywords: ["AI policy", "machine translation", "model training", "transparency", "FaunaTV"],
      sections: [
        {
          id: "principle",
          heading: "1. The principle",
          blocks: [
            {
              kind: "p",
              text: "This is an archive documenting real animals that actually lived. Its entire value rests on what you read here having happened. Our governing rule follows: **AI is a language tool, never a source of fact.**",
            },
            {
              kind: "note",
              tone: "warning",
              title: "What we will never do",
              text: "We will not use AI to generate an event, a date, or an animal's name that no human source documented. A fabricated incident in a natural-history archive becomes indistinguishable from the record within a few years — and then it propagates.",
            },
          ],
        },
        {
          id: "where-we-use-it",
          heading: "2. Where we actually use it",
          blocks: [
            {
              kind: "definitions",
              items: [
                {
                  term: "Translation and localisation",
                  text: "The only use live today. Editorial text is written in Arabic first, and Google's Gemini Flash model is used to draft the English version in documentary register. The draft appears in the editing panel and is not published until a human editor accepts it.",
                },
                {
                  term: "Copy editing",
                  text: "We may use automated assistance to improve the phrasing of text a human already wrote — shortening a sentence, fixing a spelling. The facts remain exactly as the editor established them.",
                },
                {
                  term: "Automated filtering",
                  text: "We may use automated filters for a first pass at spam and obviously violating material. Any decision to remove or restrict is reviewed by a human — see [[community-guidelines]].",
                },
              ],
            },
          ],
        },
        {
          id: "where-we-dont",
          heading: "3. Where we refuse to use it",
          blocks: [
            {
              kind: "list",
              items: [
                "**Generating facts:** no event, date, lineage, cause of death or animal name comes from a model.",
                "**Generating images:** no generated images of real animals. Every image in the archive was taken of a real creature.",
                "**Generating video:** no synthetic footage presented as documentation.",
                "**Fabricating testimony:** no quotes attributed to a researcher or ranger who did not say them.",
                "**Purely automated decisions** with legal effect on a user.",
              ],
            },
          ],
        },
        {
          id: "human-review",
          heading: "4. Human review",
          blocks: [
            {
              kind: "p",
              text: "Every automated output passes a human editor before publication. The editor is fully responsible for the published text, whether they wrote it or accepted a machine draft — nobody is excused because \"the model wrote it\".",
            },
            {
              kind: "p",
              text: "When machine-translated text misses a meaning, that is an editorial error, corrected and recorded under [[editorial-policy]] like any other.",
            },
          ],
        },
        {
          id: "your-data",
          heading: "5. Your data and AI models",
          blocks: [
            {
              kind: "p",
              text: "We do not send your personal data to any AI model. What goes to the model provider is editorial text intended for public publication, submitted from the admin panel, containing no user data.",
            },
            {
              kind: "p",
              text: "We do not use user content or usage records to train models, and we do not sell them to anyone who does. See [[privacy]].",
            },
          ],
        },
        {
          id: "training-on-our-content",
          heading: "6. Training models on our content",
          blocks: [
            {
              kind: "p",
              text: "We do not permit FaunaTV content — text, images or data — to be extracted for training artificial-intelligence models or building datasets, whether commercial or academic, without express written permission.",
            },
            {
              kind: "p",
              text: "That refusal covers automated crawling beyond what the published robots.txt allows. Legitimate research requests are welcome at {{copyright}} and are considered case by case.",
            },
          ],
        },
        {
          id: "future",
          heading: "7. Looking ahead",
          blocks: [
            {
              kind: "p",
              text: "If we expand our use of AI — semantic search, recommendations, summarisation — we will update this document before switching it on, and clearly label any automated output shown directly to a reader.",
            },
            { kind: "contact", email: "legal", label: "Questions about our use of AI" },
          ],
        },
      ],
    },
  },
};
