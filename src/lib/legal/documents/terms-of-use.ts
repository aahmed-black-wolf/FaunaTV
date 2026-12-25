import type { LegalDoc } from "@/lib/legal/types";

export const termsOfUse: LegalDoc = {
  slug: "terms-of-use",
  group: "agreement",
  updated: "2026-08-07",
  related: ["terms", "acceptable-use", "copyright", "legal-notices"],
  content: {
    ar: {
      title: "شروط الاستخدام",
      short: "شروط الاستخدام",
      summary:
        "القواعد العملية لاستخدام منصة فاونا تيفي: نطاق الترخيص الممنوح لك، والقيود التقنية، والوصول عبر الأجهزة والتطبيقات، وحدود ما نضمنه بشأن التوافر.",
      keywords: ["شروط الاستخدام", "ترخيص المشاهدة", "قواعد الوصول", "فاونا تيفي"],
      sections: [
        {
          id: "scope",
          heading: "1. نطاق هذه الوثيقة",
          blocks: [
            {
              kind: "p",
              text: "تحكم هذه الوثيقة الطريقة التي تستخدم بها المنصة تقنيًا وعمليًا. أما الشق التعاقدي — الأهلية والاشتراكات والدفع والمسؤولية — فمكانه [[terms]]. وأما ما يُمنع فعله سلوكيًا فمكانه [[acceptable-use]]. الوثائق الثلاث تُقرأ معًا.",
            },
            {
              kind: "p",
              text: "تسري هذه الشروط على كل وسائل الوصول إلى فاونا تيفي: المتصفح، وأي تطبيق جوال رسمي نُصدره مستقبلًا، وأي واجهة برمجية نتيحها للعامة.",
            },
          ],
        },
        {
          id: "licence",
          heading: "2. الترخيص الممنوح لك",
          blocks: [
            {
              kind: "p",
              text: "نمنحك ترخيصًا محدودًا، شخصيًا، غير حصري، غير قابل للنقل، وقابلًا للإلغاء، بالوصول إلى المنصة ومشاهدة محتواها لأغراضك الشخصية وغير التجارية.",
            },
            {
              kind: "p",
              text: "يشمل هذا الترخيص: المشاهدة والقراءة على أجهزتك، ومشاركة روابط الصفحات، والاقتباس المحدود مع نسبة المصدر إلى فاونا تيفي ورابط الصفحة الأصلية.",
            },
            {
              kind: "list",
              items: [
                "لا يشمل الترخيص إعادة نشر المحتوى أو أجزاء جوهرية منه على منصة أخرى.",
                "لا يشمل استخدام المحتوى تجاريًا أو ضمن منتج مدفوع أو مموّل بالإعلان.",
                "لا يشمل إزالة إشارات حقوق النشر أو العلامات من المواد.",
                "لا يشمل استخراج المحتوى لبناء قاعدة بيانات أو أرشيف مشتق.",
              ],
            },
            {
              kind: "p",
              text: "أي استخدام يتجاوز ذلك يحتاج إذنًا كتابيًا مسبقًا. تفاصيل طلب الإذن في [[copyright]].",
            },
          ],
        },
        {
          id: "technical",
          heading: "3. القيود التقنية",
          blocks: [
            {
              kind: "p",
              text: "المنصة نظام مشترك، وسلامتها شرط لعمل الخدمة لبقية المستخدمين. لذلك يُمنع:",
            },
            {
              kind: "list",
              items: [
                "محاولة الوصول غير المصرّح به إلى أي جزء من المنصة أو خوادمها أو قواعد بياناتها.",
                "التحايل على أي إجراء أمني أو تقييد وصول أو جدار دفع.",
                "الهندسة العكسية أو فك تجميع أي جزء من البرمجيات، إلا بالقدر الذي يجيزه القانون صراحةً.",
                "إدخال برمجيات خبيثة أو شيفرة ضارة أو أي شيء يعطّل تشغيل المنصة.",
                "تحميل زائد متعمّد أو أي سلوك يستنزف موارد الخدمة بغير الغرض المقصود منها.",
                "إخفاء مصدر طلباتك أو انتحال هوية جهة أخرى في ترويسات الطلبات.",
              ],
            },
          ],
          subsections: [
            {
              id: "automated-access",
              heading: "3.1 الوصول الآلي والاستخراج",
              blocks: [
                {
                  kind: "p",
                  text: "الزحف الآلي مسموح به فقط لمحركات البحث التي تحترم ملف robots.txt المنشور على النطاق. وأي استخراج منهجي آخر — بما في ذلك جمع المحتوى لتدريب نماذج ذكاء اصطناعي — يحتاج إذنًا كتابيًا صريحًا منا.",
                },
                {
                  kind: "p",
                  text: "موقفنا من استخدام محتوانا في تدريب النماذج مشروح بالتفصيل في [[ai-policy]].",
                },
              ],
            },
          ],
        },
        {
          id: "availability",
          heading: "4. التوافر والصيانة",
          blocks: [
            {
              kind: "p",
              text: "نبذل جهدًا معقولًا لإبقاء المنصة متاحة، لكن الخدمة تعتمد على شبكات ومزوّدين خارجيين. قد يتأثر التوافر بصيانة مجدولة أو طارئة، أو بأعطال خارج سيطرتنا.",
            },
            {
              kind: "p",
              text: "قد نغيّر واجهة المنصة أو نعيد ترتيب أقسامها أو نُوقف مزايا. وإذا كان التغيير جوهريًا ويمسّ اشتراكًا مدفوعًا، فسنُشعر المشتركين مسبقًا وفق [[terms]].",
            },
          ],
        },
        {
          id: "third-party",
          heading: "5. المحتوى والروابط الخارجية",
          blocks: [
            {
              kind: "p",
              text: "تتضمن المنصة مشغّلات فيديو مضمّنة من منصات خارجية (مثل يوتيوب)، وإعلانات تعرضها شبكات إعلانية، وروابط إلى مواقع لا نديرها.",
            },
            {
              kind: "p",
              text: "استخدامك لتلك الخدمات يخضع لشروطها وسياسات خصوصيتها، لا لشروطنا. لا نتحكم في محتواها ولا نضمن دقته أو استمراره. راجع [[disclaimer]] و[[privacy]].",
            },
          ],
        },
        {
          id: "mobile",
          heading: "6. التطبيقات المستقبلية",
          blocks: [
            {
              kind: "p",
              text: "عند إصدار تطبيق رسمي لفاونا تيفي، تسري هذه الشروط عليه بالكامل، إضافةً إلى شروط متجر التطبيقات الذي حصلت منه على النسخة.",
            },
            {
              kind: "p",
              text: "نمنحك عندها ترخيصًا شخصيًا غير قابل للنقل بتثبيت التطبيق واستخدامه على الأجهزة التي تملكها أو تتحكم فيها. ولا يجوز توزيع النسخة أو تعديلها أو استخراج مكوّناتها.",
            },
          ],
        },
        {
          id: "enforcement",
          heading: "7. الإنفاذ",
          blocks: [
            {
              kind: "p",
              text: "قد نستجيب لمخالفة هذه الشروط بتقييد الوصول أو تعليق حساب أو إنهائه، بحسب جسامة المخالفة وتكرارها. وحيث يكون التصرف مخالفًا للقانون، قد نُبلّغ الجهات المختصة.",
            },
            {
              kind: "p",
              text: "إن رأيت أن إجراءً اتُّخذ بحقك عن خطأ، راسلنا على {{support}} موضحًا الحساب والتاريخ وما تعتقد أنه حدث.",
            },
          ],
        },
        {
          id: "law",
          heading: "8. القانون المطبّق",
          blocks: [
            {
              kind: "p",
              text: "تخضع هذه الشروط لقوانين {{country}}، وتختص {{courts}} بنظر أي نزاع ينشأ عنها، على النحو المفصّل في [[terms]].",
            },
            { kind: "contact", email: "legal", label: "أسئلة حول شروط الاستخدام" },
          ],
        },
      ],
    },
    en: {
      title: "Terms of Use",
      short: "Terms of Use",
      summary:
        "The practical rules for using the FaunaTV platform: the scope of the licence granted to you, technical restrictions, access across devices and apps, and what we do and do not guarantee about availability.",
      keywords: ["terms of use", "viewing licence", "access rules", "FaunaTV"],
      sections: [
        {
          id: "scope",
          heading: "1. Scope of this document",
          blocks: [
            {
              kind: "p",
              text: "This document governs how you use the platform technically and practically. The contractual half — eligibility, subscriptions, payment, liability — sits in [[terms]]. What is prohibited as a matter of conduct sits in [[acceptable-use]]. The three are read together.",
            },
            {
              kind: "p",
              text: "These terms apply to every means of reaching FaunaTV: the browser, any official mobile application we release in future, and any public API we make available.",
            },
          ],
        },
        {
          id: "licence",
          heading: "2. The licence granted to you",
          blocks: [
            {
              kind: "p",
              text: "We grant you a limited, personal, non-exclusive, non-transferable and revocable licence to access the platform and view its Content for your own personal, non-commercial purposes.",
            },
            {
              kind: "p",
              text: "That licence covers: viewing and reading on your devices, sharing page links, and limited quotation with attribution to FaunaTV and a link to the original page.",
            },
            {
              kind: "list",
              items: [
                "It does not cover republishing the Content, or substantial parts of it, on another platform.",
                "It does not cover commercial use, or use within a paid or ad-funded product.",
                "It does not cover removing copyright notices or marks from any material.",
                "It does not cover extracting Content to build a database or a derivative archive.",
              ],
            },
            {
              kind: "p",
              text: "Anything beyond that needs prior written permission. [[copyright]] explains how to ask.",
            },
          ],
        },
        {
          id: "technical",
          heading: "3. Technical restrictions",
          blocks: [
            {
              kind: "p",
              text: "The platform is a shared system, and its integrity is a condition of the service working for everyone else. You therefore may not:",
            },
            {
              kind: "list",
              items: [
                "Attempt unauthorised access to any part of the platform, its servers or its databases.",
                "Circumvent any security measure, access restriction or paywall.",
                "Reverse-engineer or decompile any part of the software, except to the extent the law expressly permits.",
                "Introduce malware, harmful code, or anything that disrupts the platform's operation.",
                "Deliberately overload the service or behave in any way that drains its resources beyond its intended purpose.",
                "Disguise the origin of your requests or impersonate another party in request headers.",
              ],
            },
          ],
          subsections: [
            {
              id: "automated-access",
              heading: "3.1 Automated access and extraction",
              blocks: [
                {
                  kind: "p",
                  text: "Automated crawling is permitted only for search engines that respect the robots.txt file published on the domain. Any other systematic extraction — including harvesting Content to train artificial-intelligence models — requires our express written permission.",
                },
                {
                  kind: "p",
                  text: "Our position on the use of our Content for model training is set out in full in [[ai-policy]].",
                },
              ],
            },
          ],
        },
        {
          id: "availability",
          heading: "4. Availability and maintenance",
          blocks: [
            {
              kind: "p",
              text: "We make reasonable efforts to keep the platform available, but the service depends on external networks and providers. Availability may be affected by scheduled or emergency maintenance, or by failures outside our control.",
            },
            {
              kind: "p",
              text: "We may change the platform's interface, reorganise its sections, or discontinue features. Where a change is material and affects a paid subscription, we will notify subscribers in advance in accordance with [[terms]].",
            },
          ],
        },
        {
          id: "third-party",
          heading: "5. Third-party content and links",
          blocks: [
            {
              kind: "p",
              text: "The platform embeds video players from external services (such as YouTube), carries advertisements delivered by advertising networks, and links to sites we do not operate.",
            },
            {
              kind: "p",
              text: "Your use of those services is governed by their terms and privacy policies, not ours. We do not control their content and do not guarantee its accuracy or continued availability. See [[disclaimer]] and [[privacy]].",
            },
          ],
        },
        {
          id: "mobile",
          heading: "6. Future applications",
          blocks: [
            {
              kind: "p",
              text: "When an official FaunaTV application is released, these terms apply to it in full, alongside the terms of the app store you obtained your copy from.",
            },
            {
              kind: "p",
              text: "We will then grant you a personal, non-transferable licence to install and use the application on devices you own or control. You may not distribute, modify or extract components from your copy.",
            },
          ],
        },
        {
          id: "enforcement",
          heading: "7. Enforcement",
          blocks: [
            {
              kind: "p",
              text: "We may respond to a breach of these terms by restricting access, or suspending or terminating an account, according to the seriousness and repetition of the breach. Where conduct is unlawful, we may report it to the competent authorities.",
            },
            {
              kind: "p",
              text: "If you believe action was taken against you in error, write to {{support}} setting out the account, the date, and what you believe happened.",
            },
          ],
        },
        {
          id: "law",
          heading: "8. Governing law",
          blocks: [
            {
              kind: "p",
              text: "These terms are governed by the laws of {{country}}, and {{courts}} have jurisdiction over any dispute arising from them, as set out in detail in [[terms]].",
            },
            { kind: "contact", email: "legal", label: "Questions about these Terms of Use" },
          ],
        },
      ],
    },
  },
};
