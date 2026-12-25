import type { LegalDoc } from "@/lib/legal/types";

export const acceptableUse: LegalDoc = {
  slug: "acceptable-use",
  group: "conduct",
  updated: "2026-08-07",
  related: ["community-guidelines", "terms-of-use", "content-removal", "terms"],
  content: {
    ar: {
      title: "سياسة الاستخدام المقبول",
      short: "الاستخدام المقبول",
      summary:
        "ما يُمنع فعله على فاونا تيفي: المحتوى المحظور، وإساءة استخدام النظام، والتلاعب بالإعلانات، والأضرار الخاصة بالحياة البرية — وكيف نُنفّذ هذه القواعد.",
      keywords: ["سياسة الاستخدام المقبول", "المحتوى المحظور", "إساءة الاستخدام", "فاونا تيفي"],
      sections: [
        {
          id: "principle",
          heading: "1. المبدأ",
          blocks: [
            {
              kind: "p",
              text: "فاونا تيفي أرشيف يوثّق الحياة البرية ويحترمها. القاعدة الحاكمة بسيطة: لا تستخدم المنصة لإيذاء إنسان، ولا لإيذاء حيوان، ولا لإفساد الخدمة على غيرك.",
            },
            {
              kind: "p",
              text: "تسري هذه السياسة على كل ما تفعله عبر المنصة: التعليقات، ومحتوى الملف الشخصي، والرسائل، والبلاغات، والطلبات التي ترسلها إلى فريقنا.",
            },
          ],
        },
        {
          id: "prohibited-content",
          heading: "2. المحتوى المحظور",
          blocks: [
            { kind: "p", text: "يُمنع إرسال أو نشر أي محتوى:" },
            {
              kind: "list",
              items: [
                "غير قانوني، أو يحرّض على جريمة، أو يسهّل ارتكابها.",
                "يحضّ على الكراهية أو العنف ضد شخص أو جماعة على أساس العرق أو الدين أو الأصل أو الجنس أو الإعاقة.",
                "يتضمّن تهديدًا أو تحرّشًا أو ملاحقة أو تشهيرًا بشخص بعينه.",
                "إباحي أو جنسي صريح، أو يعرض أي محتوى جنسي يتعلق بقُصّر بأي صورة.",
                "ينتهك حق مؤلف أو علامة تجارية أو حقًا مجاورًا لا تملكه — راجع [[copyright]].",
                "يكشف بيانات شخصية لأحد دون إذنه (العنوان، الهاتف، مستندات الهوية).",
                "احتيالي أو مضلّل، أو ينتحل صفة شخص أو جهة أو انتماء لفاونا تيفي.",
                "دعائي أو تجاري غير مصرّح به، أو رسائل متكررة غير مرغوبة.",
              ],
            },
          ],
        },
        {
          id: "wildlife-harm",
          heading: "3. الأضرار المتعلقة بالحياة البرية",
          blocks: [
            {
              kind: "p",
              text: "هذه المنصة عن الحياة البرية، وهي لذلك تحمل مسؤولية خاصة. تُحظر الفئات التالية حظرًا مطلقًا، حتى لو كانت قانونية في بلد ما:",
            },
            {
              kind: "list",
              items: [
                "محتوى يمجّد الصيد غير المشروع أو الاتجار بالأنواع المهددة أو أجزائها.",
                "محتوى يعرض قسوة متعمّدة على الحيوانات أو يحتفي بها، أو يقدّمها كترفيه.",
                "الكشف عن الإحداثيات أو المواقع الدقيقة لأفراد أو مجموعات من أنواع مهددة — هذه المعلومة تُستخدم فعليًا في تتبّع الفرائس من قِبل الصيادين غير الشرعيين.",
                "الترويج للتعامل المباشر مع الحيوانات البرية أو إطعامها أو الاقتراب منها بما يخالف إرشادات السلامة والحفاظ.",
                "بيع أو عرض مواد محظورة مستخرجة من الحياة البرية (عاج، قرون، جلود أنواع محمية).",
              ],
            },
            {
              kind: "note",
              tone: "warning",
              title: "حجب المواقع الحساسة",
              text: "قد نحجب أو نُعمّم عمدًا أي معلومة عن موقع نراها قد تعرّض حيوانًا للخطر، حتى إن كانت واردة في مصدر منشور. الحفاظ يسبق اكتمال البيانات.",
            },
          ],
        },
        {
          id: "system-abuse",
          heading: "4. إساءة استخدام النظام",
          blocks: [
            {
              kind: "list",
              items: [
                "محاولة اختراق المنصة أو اختبار ثغراتها دون إذن كتابي مسبق.",
                "التحايل على حدود المعدّل أو قيود الوصول أو جدران الدفع.",
                "استخدام روبوتات أو سكربتات لاستخراج المحتوى بالمخالفة لـ[[terms-of-use]].",
                "إنشاء حسابات متعددة للتحايل على حظر أو على حدود الاستخدام.",
                "بيع حساب أو تأجيره أو مشاركة بيانات دخوله.",
                "إرسال بلاغات إزالة كاذبة أو كيدية — راجع [[content-removal]].",
              ],
            },
            {
              kind: "p",
              text: "إن اكتشفت ثغرة أمنية، فالمسار المسؤول هو إبلاغنا على {{legal}} قبل الإفصاح عنها لأي جهة أخرى، ومنحنا وقتًا معقولًا لمعالجتها.",
            },
          ],
        },
        {
          id: "ad-abuse",
          heading: "5. التلاعب بالإعلانات",
          blocks: [
            {
              kind: "p",
              text: "تُموَّل المحتويات المجانية بالإعلانات، والتلاعب بها يضرّ المنصة مباشرةً ويعرّض حساباتنا الإعلانية للإيقاف. يُحظر:",
            },
            {
              kind: "list",
              items: [
                "النقر على الإعلانات بغرض زيادة العائد، أو حثّ الآخرين على ذلك.",
                "استخدام أدوات آلية لتوليد مشاهدات أو نقرات.",
                "إخفاء الإعلانات أو تعديل موضعها أو إدراج إعلانات غير مصرّح بها في صفحات المنصة.",
                "توجيه حركة مرور مصطنعة إلى المنصة بأي وسيلة.",
              ],
            },
          ],
        },
        {
          id: "enforcement",
          heading: "6. الإنفاذ والعقوبات",
          blocks: [
            {
              kind: "p",
              text: "نتعامل مع المخالفات بتدرّج يتناسب مع جسامتها وتكرارها ونيّة صاحبها:",
            },
            {
              kind: "list",
              ordered: true,
              items: [
                "**تنبيه** مع إزالة المحتوى المخالف.",
                "**تقييد مؤقت** لبعض المزايا أو للنشر.",
                "**تعليق الحساب** لمدة محددة.",
                "**إنهاء دائم** للحساب ومنع إعادة التسجيل.",
                "**إبلاغ الجهات المختصة** حين ينطوي التصرف على جريمة أو خطر على شخص أو على نوع مهدد.",
              ],
            },
            {
              kind: "p",
              text: "المخالفات الجسيمة — المحتوى الجنسي المتعلق بالقُصّر، والتهديد الموثوق بالعنف، وتيسير الاتجار بالأنواع المهددة — تؤدي إلى الإنهاء الفوري دون تدرّج.",
            },
          ],
        },
        {
          id: "reporting",
          heading: "7. الإبلاغ والاعتراض",
          blocks: [
            {
              kind: "p",
              text: "أبلِغنا عن أي مخالفة على {{support}} مع رابط المحتوى ووصف موجز للمشكلة. وإذا اتُّخذ إجراء ضدك وترى أنه خاطئ، يمكنك الاعتراض خلال 30 يومًا وسنراجع القرار مراجعة بشرية.",
            },
            { kind: "contact", email: "support", label: "البلاغات والاعتراضات" },
            { kind: "contact", email: "legal", label: "الثغرات الأمنية والمسائل القانونية" },
          ],
        },
      ],
    },
    en: {
      title: "Acceptable Use Policy",
      short: "Acceptable Use",
      summary:
        "What you may not do on FaunaTV: prohibited content, system abuse, ad manipulation, and the wildlife-specific harms this platform refuses to host — and how we enforce these rules.",
      keywords: ["acceptable use policy", "prohibited content", "platform abuse", "FaunaTV"],
      sections: [
        {
          id: "principle",
          heading: "1. The principle",
          blocks: [
            {
              kind: "p",
              text: "FaunaTV is an archive that documents wildlife and respects it. The governing rule is simple: do not use the platform to harm a person, to harm an animal, or to degrade the service for anyone else.",
            },
            {
              kind: "p",
              text: "This policy applies to everything you do through the platform: comments, profile material, messages, reports, and the requests you send our team.",
            },
          ],
        },
        {
          id: "prohibited-content",
          heading: "2. Prohibited content",
          blocks: [
            { kind: "p", text: "You may not submit or post content that:" },
            {
              kind: "list",
              items: [
                "Is unlawful, incites a crime, or facilitates one.",
                "Incites hatred or violence against a person or group on the basis of race, religion, origin, sex or disability.",
                "Contains threats, harassment, stalking or defamation of an identifiable person.",
                "Is pornographic or sexually explicit, or depicts sexual content involving minors in any form.",
                "Infringes a copyright, trade mark or neighbouring right you do not hold — see [[copyright]].",
                "Discloses someone's personal data without their consent (address, phone number, identity documents).",
                "Is fraudulent or deceptive, or impersonates a person, an organisation, or an affiliation with FaunaTV.",
                "Is unauthorised promotional or commercial material, or repetitive unsolicited messaging.",
              ],
            },
          ],
        },
        {
          id: "wildlife-harm",
          heading: "3. Wildlife-related harms",
          blocks: [
            {
              kind: "p",
              text: "This is a platform about wildlife, and it therefore carries a particular responsibility. The following categories are absolutely prohibited, even where they may be lawful somewhere:",
            },
            {
              kind: "list",
              items: [
                "Content glorifying poaching, or trafficking in endangered species or their parts.",
                "Content depicting or celebrating deliberate cruelty to animals, or presenting it as entertainment.",
                "Disclosure of precise coordinates or locations of individuals or groups of endangered species — that information is used in practice by poachers to track their targets.",
                "Promoting direct handling, feeding of, or approach to wild animals contrary to safety and conservation guidance.",
                "Offering or advertising prohibited wildlife products (ivory, horn, protected-species skins).",
              ],
            },
            {
              kind: "note",
              tone: "warning",
              title: "Withholding sensitive locations",
              text: "We may deliberately withhold or generalise any location information we judge could put an animal at risk, even where it appears in a published source. Conservation comes before completeness of data.",
            },
          ],
        },
        {
          id: "system-abuse",
          heading: "4. System abuse",
          blocks: [
            {
              kind: "list",
              items: [
                "Attempting to breach the platform or probe it for vulnerabilities without prior written permission.",
                "Circumventing rate limits, access restrictions or paywalls.",
                "Using bots or scripts to extract Content contrary to [[terms-of-use]].",
                "Creating multiple accounts to evade a ban or a usage limit.",
                "Selling, renting or sharing the credentials to an account.",
                "Filing false or vexatious removal notices — see [[content-removal]].",
              ],
            },
            {
              kind: "p",
              text: "If you discover a security vulnerability, the responsible path is to report it to {{legal}} before disclosing it to anyone else, and to allow us reasonable time to fix it.",
            },
          ],
        },
        {
          id: "ad-abuse",
          heading: "5. Advertising manipulation",
          blocks: [
            {
              kind: "p",
              text: "Free Content is funded by advertising. Manipulating it harms the platform directly and puts our advertising accounts at risk of suspension. You may not:",
            },
            {
              kind: "list",
              items: [
                "Click advertisements to inflate revenue, or encourage others to do so.",
                "Use automated tools to generate impressions or clicks.",
                "Hide advertisements, alter their placement, or inject unauthorised advertising into platform pages.",
                "Direct artificial traffic to the platform by any means.",
              ],
            },
          ],
        },
        {
          id: "enforcement",
          heading: "6. Enforcement and sanctions",
          blocks: [
            {
              kind: "p",
              text: "We respond to violations proportionately, according to seriousness, repetition and intent:",
            },
            {
              kind: "list",
              ordered: true,
              items: [
                "**A warning**, with removal of the offending content.",
                "**Temporary restriction** of certain features or of posting.",
                "**Suspension** of the account for a defined period.",
                "**Permanent termination** of the account and a bar on re-registration.",
                "**Referral to the authorities** where conduct involves a crime, or a risk to a person or to an endangered species.",
              ],
            },
            {
              kind: "p",
              text: "Severe violations — sexual content involving minors, credible threats of violence, and facilitation of trafficking in endangered species — result in immediate termination without escalation.",
            },
          ],
        },
        {
          id: "reporting",
          heading: "7. Reporting and appeals",
          blocks: [
            {
              kind: "p",
              text: "Report a violation to {{support}} with a link to the content and a brief description of the problem. If action is taken against you and you believe it is wrong, you may appeal within 30 days and a human will review the decision.",
            },
            { kind: "contact", email: "support", label: "Reports and appeals" },
            { kind: "contact", email: "legal", label: "Security vulnerabilities and legal matters" },
          ],
        },
      ],
    },
  },
};
