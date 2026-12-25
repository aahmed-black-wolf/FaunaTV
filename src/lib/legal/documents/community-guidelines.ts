import type { LegalDoc } from "@/lib/legal/types";

export const communityGuidelines: LegalDoc = {
  slug: "community-guidelines",
  group: "conduct",
  updated: "2026-08-07",
  related: ["acceptable-use", "editorial-policy", "content-removal", "terms"],
  content: {
    ar: {
      title: "إرشادات المجتمع",
      short: "إرشادات المجتمع",
      summary:
        "المعايير التي نتوقعها في نقاشات فاونا تيفي: كيف نتحدث عن الحياة البرية، وكيف نختلف باحترام، وكيف تعمل مراجعة المحتوى وحق الاعتراض.",
      keywords: ["إرشادات المجتمع", "قواعد النقاش", "الإشراف على المحتوى", "فاونا تيفي"],
      sections: [
        {
          id: "purpose",
          heading: "1. لماذا توجد هذه الإرشادات",
          blocks: [
            {
              kind: "p",
              text: "الأساطير التي نوثّقها حقيقية: حيوانات عاشت في أماكن محددة وتركت أثرًا وثّقه باحثون وحرّاس محميات ومصوّرون. النقاش حولها يستحق المستوى نفسه من الجدّية.",
            },
            {
              kind: "p",
              text: "هذه الإرشادات تصف ما نتوقعه من المشاركين. وهي مكمّلة لـ[[acceptable-use]] الذي يحدد المحظورات الصريحة، لكنها تذهب أبعد: المحظور ليس المعيار الوحيد، والمجتمع الجيد يُبنى على ما هو أعلى من الحد الأدنى.",
            },
            {
              kind: "note",
              tone: "info",
              title: "ميزات المجتمع قيد التطوير",
              text: "التعليقات والنقاش لم تُفعّل بعد على فاونا تيفي. نُنشر هذه الإرشادات مسبقًا حتى يكون المعيار معروفًا منذ أول مشاركة، لا بعد أول مشكلة.",
            },
          ],
        },
        {
          id: "expectations",
          heading: "2. ما نتوقعه منك",
          blocks: [
            {
              kind: "list",
              items: [
                "**ناقش الفكرة لا الشخص.** الاختلاف حول تفسير سلوك حيواني أو حول رواية حدث أمر صحي؛ التهجّم على من يخالفك ليس كذلك.",
                "**اذكر مصدرك.** إن صحّحت معلومة أو أضفت واقعة، أشِر إلى مصدرها — دراسة، تقرير محمية، فيلم موثّق. الادعاء بلا مصدر لا يصحّح شيئًا.",
                "**افصل بين ما تعرفه وما تظنه.** «أعتقد أن هذا اللبوة نفسها» و«هذه اللبوة نفسها» جملتان مختلفتان تمامًا.",
                "**احترم عمل الآخرين.** المصوّرون والباحثون وحرّاس المحميات مصدر معظم ما تراه هنا. لا تنسب عملهم لغيرهم ولا تقلّل منه.",
                "**اكتب بلغة مفهومة.** العربية والإنجليزية كلتاهما مرحّب بهما في النقاش.",
              ],
            },
          ],
        },
        {
          id: "wildlife-respect",
          heading: "3. الحديث عن الحيوانات",
          blocks: [
            {
              kind: "p",
              text: "الأرشيف يسرد قصص حيوانات بأسمائها، وهذا يخلق ارتباطًا عاطفيًا حقيقيًا — وهو مقصود. لكنه يستلزم انضباطًا:",
            },
            {
              kind: "list",
              items: [
                "لا تُسقِط نوايا بشرية على سلوك حيواني كأنها حقيقة مثبتة. الافتراس ليس «شرًا»، والدفاع عن الصغار ليس «بطولة» بالمعنى الأخلاقي البشري.",
                "لا تستخدم صفحة حيوان نافق كمساحة لمهاجمة جهة أو دولة أو مجتمع محلي.",
                "لا تنشر مواقع دقيقة لحيوانات حية من أنواع مهددة، مهما بدا المصدر علنيًا.",
                "لا تشجّع على الاقتراب من الحياة البرية أو إطعامها أو لمسها.",
                "المحتوى الذي يعرض معاناة حقيقية يُناقش بجدية توثيقية، لا كمادة للإثارة.",
              ],
            },
          ],
        },
        {
          id: "corrections",
          heading: "4. التصحيح والخلاف مع المحتوى",
          blocks: [
            {
              kind: "p",
              text: "نرحّب بالتصحيح. إذا وجدت خطأ في تاريخ أو اسم أو نسبة فيلم أو واقعة، أخبرنا — نُصحّح ونوثّق التصحيح وفق [[editorial-policy]].",
            },
            {
              kind: "p",
              text: "الخلاف حول التفسير شيء آخر: كثير من قصص الحياة البرية تحتمل أكثر من قراءة، ونحن نوضّح في الصفحة نفسها ما هو موثّق وما هو ترجيح. النقاش حول الترجيحات مرحّب به ما دام محترمًا ومسنودًا.",
            },
          ],
        },
        {
          id: "moderation",
          heading: "5. كيف تعمل المراجعة",
          blocks: [
            {
              kind: "p",
              text: "قد نستخدم فلاتر آلية للكشف المبدئي عن المحتوى المخالف الواضح (السبام، الروابط الخبيثة، الألفاظ المسيئة). لكن أي قرار بإزالة مشاركة أو تقييد حساب يمرّ بمراجعة بشرية.",
            },
            {
              kind: "list",
              items: [
                "قد نُزيل مشاركة، أو نُخفيها مؤقتًا لحين المراجعة.",
                "قد نُقيّد قدرة حساب على النشر لمدة محددة.",
                "نُخطرك عند اتخاذ إجراء ضدك، مع بيان القاعدة المخالَفة.",
                "لا نُزيل مشاركة لمجرد أنها تنتقد فاونا تيفي أو محتواها.",
              ],
            },
          ],
        },
        {
          id: "appeals",
          heading: "6. الاعتراض",
          blocks: [
            {
              kind: "p",
              text: "لك أن تعترض على أي قرار خلال 30 يومًا بمراسلة {{support}}. يراجع الاعتراضَ شخص لم يتخذ القرار الأصلي، ونردّ عليك خلال 14 يوم عمل بقرار مسبّب.",
            },
            { kind: "contact", email: "support", label: "الإبلاغ والاعتراض على قرارات المراجعة" },
          ],
        },
      ],
    },
    en: {
      title: "Community Guidelines",
      short: "Community Guidelines",
      summary:
        "The standard we expect in FaunaTV discussions: how we talk about wildlife, how we disagree well, and how moderation and the right of appeal work.",
      keywords: ["community guidelines", "discussion rules", "content moderation", "FaunaTV"],
      sections: [
        {
          id: "purpose",
          heading: "1. Why these guidelines exist",
          blocks: [
            {
              kind: "p",
              text: "The legends we document are real: animals that lived in specific places and left a record kept by researchers, rangers and filmmakers. Discussion of them deserves the same seriousness.",
            },
            {
              kind: "p",
              text: "These guidelines describe what we expect of participants. They complement [[acceptable-use]], which sets out the explicit prohibitions, but they go further: the prohibited is not the only standard, and a good community is built on more than the minimum.",
            },
            {
              kind: "note",
              tone: "info",
              title: "Community features are in development",
              text: "Comments and discussion are not yet live on FaunaTV. We publish these guidelines ahead of time so the standard is known from the first contribution rather than written after the first problem.",
            },
          ],
        },
        {
          id: "expectations",
          heading: "2. What we expect of you",
          blocks: [
            {
              kind: "list",
              items: [
                "**Argue with the idea, not the person.** Disagreement about how to read an animal's behaviour, or how an event unfolded, is healthy; attacking whoever disagrees with you is not.",
                "**Cite your source.** If you correct a fact or add one, point to where it comes from — a study, a reserve report, a documented film. An unsourced assertion corrects nothing.",
                "**Separate what you know from what you suspect.** \"I think this is the same lioness\" and \"this is the same lioness\" are entirely different statements.",
                "**Respect other people's work.** Photographers, researchers and rangers are the source of most of what you see here. Do not misattribute their work or belittle it.",
                "**Write so others can follow.** Arabic and English are both welcome in discussion.",
              ],
            },
          ],
        },
        {
          id: "wildlife-respect",
          heading: "3. Talking about the animals",
          blocks: [
            {
              kind: "p",
              text: "The archive tells the stories of animals by name, and that creates a genuine emotional attachment — deliberately so. But it demands discipline:",
            },
            {
              kind: "list",
              items: [
                "Do not project human intent onto animal behaviour as established fact. Predation is not \"evil\", and defending cubs is not \"heroism\" in the human moral sense.",
                "Do not use the page of a dead animal as a space to attack an organisation, a country or a local community.",
                "Do not post precise locations of living animals of endangered species, however public the source appears to be.",
                "Do not encourage approaching, feeding or touching wildlife.",
                "Content showing real suffering is discussed with documentary seriousness, not as spectacle.",
              ],
            },
          ],
        },
        {
          id: "corrections",
          heading: "4. Corrections and disagreeing with the content",
          blocks: [
            {
              kind: "p",
              text: "We welcome corrections. If you find an error in a date, a name, a film attribution or an event, tell us — we correct it and record the correction in line with [[editorial-policy]].",
            },
            {
              kind: "p",
              text: "Disagreement about interpretation is a different thing: many wildlife stories admit more than one reading, and we mark on the page itself what is documented and what is inference. Debate about the inferences is welcome so long as it is respectful and supported.",
            },
          ],
        },
        {
          id: "moderation",
          heading: "5. How moderation works",
          blocks: [
            {
              kind: "p",
              text: "We may use automated filters for a first pass at obviously violating material (spam, malicious links, abusive language). But any decision to remove a post or restrict an account is reviewed by a human.",
            },
            {
              kind: "list",
              items: [
                "We may remove a post, or hide it temporarily pending review.",
                "We may restrict an account's ability to post for a defined period.",
                "We notify you when action is taken against you, stating the rule breached.",
                "We do not remove a post merely because it criticises FaunaTV or its content.",
              ],
            },
          ],
        },
        {
          id: "appeals",
          heading: "6. Appeals",
          blocks: [
            {
              kind: "p",
              text: "You may appeal any decision within 30 days by writing to {{support}}. Appeals are reviewed by someone who did not make the original decision, and we respond within 14 working days with reasons.",
            },
            { kind: "contact", email: "support", label: "Reports and appeals against moderation decisions" },
          ],
        },
      ],
    },
  },
};
