import type { LegalDoc } from "@/lib/legal/types";

export const cookies: LegalDoc = {
  slug: "cookies",
  group: "privacy",
  updated: "2026-12-26",
  related: ["privacy", "advertising-policy", "data-retention", "trust-center"],
  content: {
    ar: {
      title: "سياسة ملفات الارتباط",
      short: "سياسة الكوكيز",
      summary:
        "جرد كامل لكل ما تخزّنه فاونا تيفي في متصفحك — بأسمائه الحقيقية ومدته والغرض منه — وكيف تقبل الكوكيز الإعلانية أو ترفضها في أي وقت.",
      keywords: [
        "ملفات الارتباط",
        "الكوكيز",
        "الموافقة",
        "AdSense",
        "تتبّع",
        "فاونا تيفي",
      ],
      sections: [
        {
          id: "what",
          heading: "1. ما الذي نتحدث عنه",
          blocks: [
            {
              kind: "p",
              text: "«الكوكيز» في هذه الوثيقة تشمل ملفات الارتباط التقليدية وكذلك تخزين المتصفح (localStorage و sessionStorage). قانونًا تخضع الفئتان للقواعد نفسها، ومن الأنزه أن نجردهما معًا بدل الاختباء وراء التسمية.",
            },
            {
              kind: "note",
              tone: "info",
              title: "الحقيقة قد تفاجئك",
              text: "فاونا تيفي لا تضع أي كوكي تتبّع خاص بها. تحليلاتنا تعتمد على معرّف جلسة في sessionStorage يُمحى بإغلاق التبويب. الكوكيز الفعلية الوحيدة الآتية من طرف ثالث هي كوكيز الإعلانات. وننبّهك هنا إلى نقطة نفصّلها في القسم 4: شبكة الإعلانات الوحيدة التي نستخدمها هي Google AdSense، ولا تضع كوكيز إعلانية إلا بموافقتك.",
            },
          ],
        },
        {
          id: "essential",
          heading: "2. الفئة الأولى: ضرورية (لا تحتاج موافقة)",
          blocks: [
            {
              kind: "p",
              text: "بدون هذه لا تعمل الخدمة أصلًا، ولا يمكن إيقافها من داخل الموقع:",
            },
            {
              kind: "definitions",
              items: [
                {
                  term: "رمز مصادقة Supabase",
                  text: "**النوع:** localStorage · **المدة:** حتى تسجيل الخروج أو انتهاء الصلاحية · **الغرض:** إبقاؤك مسجّل الدخول بين الصفحات. لا يوجد للزائر غير المسجَّل.",
                },
                {
                  term: "wl:lang",
                  text: "**النوع:** localStorage · **المدة:** دائم حتى تمسحه · **الغرض:** تذكّر اختيارك للعربية أو الإنجليزية حتى لا يُعاد سؤالك في كل زيارة.",
                },
                {
                  term: "wl:consent",
                  text: "**النوع:** localStorage · **المدة:** 12 شهرًا · **الغرض:** تذكّر قرارك بشأن الكوكيز الإعلانية. حذفه يعني أننا سنسألك من جديد. وإذا تجاهلت الإشعار نحفظ وقت ظهوره فقط كي لا نكرره قبل أسبوع، وتبقى الكوكيز الإعلانية موقوفة.",
                },
              ],
            },
          ],
        },
        {
          id: "analytics",
          heading: "3. الفئة الثانية: قياس الأداء (مصلحة مشروعة)",
          blocks: [
            {
              kind: "definitions",
              items: [
                {
                  term: "wl:analytics:session",
                  text: "**النوع:** sessionStorage · **المدة:** حتى إغلاق التبويب · **الغرض:** ربط الصفحات التي زرتها في الجلسة نفسها لنعرف أي أقسام الأرشيف تُقرأ فعلًا. معرّف عشوائي لا يحمل اسمك ولا يُمكِّننا من التعرف عليك في زيارة قادمة.",
                },
                {
                  term: "wl:feed",
                  text: "**النوع:** sessionStorage · **المدة:** حتى إغلاق التبويب · **الغرض:** تخزين مؤقت لبيانات الأرشيف حتى لا يُعاد تحميلها في كل تنقّل. بيانات محتوى عامة، لا بيانات عنك.",
                },
              ],
            },
            {
              kind: "p",
              text: "هذه الفئة قائمة على مصلحتنا المشروعة في فهم استخدام المنصة، وقد صُمّمت لتكون أقل ما يمكن: بلا كوكيز، وبلا استمرارية عبر الزيارات. تفاصيل ما يُسجَّل في [[privacy]].",
            },
          ],
        },
        {
          id: "advertising",
          heading: "4. الفئة الثالثة: إعلانات",
          blocks: [
            {
              kind: "p",
              text: "نعرض إعلانات عبر شبكة واحدة هي Google AdSense، والقرار في الكوكيز لك: قبل موافقتك تظهر الإعلانات غير مخصّصة وبلا كوكيز إعلانية.",
            },
            {
              kind: "p",
              text: "**Google AdSense — الكوكيز والتخصيص بموافقتك فقط.**",
            },
            {
              kind: "p",
              text: "تُحمَّل نصوص Google AdSense البرمجية مع الصفحات التي تعرض إعلانات، لكنها تعمل مقيّدة إلى أن تقبل. حين تقبل، يضع Google ومزوّدوه كوكيز على نطاقاتهم لقياس الأداء ومنع الاحتيال وعرض إعلانات أوثق صلة بك.",
            },
            {
              kind: "definitions",
              items: [
                {
                  term: "‎__gads / ‎__gpi",
                  text: "**الجهة:** Google · **المدة:** حتى 13 شهرًا · **الغرض:** قياس عدد مرات ظهور الإعلان ومنع تكراره، وتمييز الطلبات الاحتيالية.",
                },
                {
                  term: "‎_gcl_*",
                  text: "**الجهة:** Google · **المدة:** حتى 90 يومًا · **الغرض:** قياس التحويلات المنسوبة إلى إعلان.",
                },
                {
                  term: "كوكيز مزوّدي Google",
                  text: "**الجهة:** شبكات شريكة لـGoogle · **المدة:** تختلف · **الغرض:** اختيار الإعلان وقياسه. القائمة الكاملة والمحدَّثة ينشرها Google في صفحة مزوّديه الإعلانيين.",
                },
              ],
            },
            {
              kind: "note",
              tone: "info",
              title: "لا كوكيز إعلانية قبل قرارك",
              text: "نُشغّل «وضع الموافقة» من Google بحالة رفض افتراضية: إلى أن تقبل، لا تُوضع كوكيز إعلانية ولا تُرسل معرّفات إعلانية. إن رفضت، تبقى الإعلانات ممكنة لكن غير مخصّصة وبلا كوكيز تتبّع.",
            },
          ],
        },
        {
          id: "embeds",
          heading: "5. المحتوى المضمّن",
          blocks: [
            {
              kind: "p",
              text: "جزء من الأفلام على المنصة يُعرض مضمّنًا من منصات ثالثة، ولكل منصة سلوكها الخاص مع الكوكيز (راجع القسم الخاص بالمصادر الخارجية في [[copyright]]).",
            },
            {
              kind: "p",
              text: "أفلام YouTube تُعرض عبر youtube-nocookie.com، وهو نطاق الخصوصية المعزّز من YouTube: لا يضع كوكيز تتبّع حتى تضغط «تشغيل» فعليًا. بعد التشغيل تسري سياسة خصوصية Google على تلك الجلسة.",
            },
            {
              kind: "p",
              text: "المنصات الأخرى — فيميو، ديلي موشن، فيسبوك، أرشيف الإنترنت وغيرها — لا تتيح جميعها نطاقًا معزّزًا مماثلًا، وقد يضع بعضها كوكيز بمجرد تحميل المشغّل داخل الصفحة، أي قبل أن تضغط «تشغيل». هذه الكوكيز يضعها ذلك الطرف الثالث وتخضع لسياسته وحده، ولا تصل إلينا بياناتها.",
            },
            {
              kind: "note",
              tone: "info",
              title: "ما الذي يمكنك فعله",
              text: "المشغّلات لا تُحمَّل إلا على صفحة فيها فيلم فعلًا — لا يُحمَّل أي مشغّل على صفحة لا تحتوي على فيديو. وإن أردت منع ذلك تمامًا، فإعدادات المتصفح الخاصة بكوكيز الطرف الثالث توقفها قبل أن توضع، وهو ما يشرحه القسم التالي.",
            },
          ],
        },
        {
          id: "control",
          heading: "6. كيف تتحكم",
          blocks: [
            {
              kind: "list",
              items: [
                "**من الموقع:** افتح لوحة تفضيلات الكوكيز من تذييل أي صفحة، وغيّر قرارك متى شئت. السحب فوري ويسري على التحميلات التالية.",
                "**من متصفحك:** يمكنك حظر الكوكيز أو حذفها كليًا من إعدادات المتصفح. حظر الفئة الضرورية قد يمنعك من تسجيل الدخول.",
                "**من إعدادات Google:** يمكنك ضبط الإعلانات المخصّصة على مستوى حسابك في Google بمعزل عن قرارك هنا.",
              ],
            },
            {
              kind: "p",
              text: "رفضك للكوكيز الإعلانية لا يقلّل من المحتوى المتاح لك على المنصة. المقابل الوحيد أن الإعلانات ستكون أقل صلة بك.",
            },
          ],
        },
        {
          id: "contact",
          heading: "7. أسئلة",
          blocks: [
            { kind: "contact", email: "privacy", label: "أسئلة حول الكوكيز والتتبّع" },
          ],
        },
      ],
    },
    en: {
      title: "Cookie Policy",
      short: "Cookie Policy",
      summary:
        "A complete inventory of everything FaunaTV stores in your browser — real names, real lifetimes, real purposes — and how to accept or refuse advertising cookies at any time.",
      keywords: [
        "cookie policy",
        "cookies",
        "consent",
        "AdSense",
        "tracking",
        "FaunaTV",
      ],
      sections: [
        {
          id: "what",
          heading: "1. What we are talking about",
          blocks: [
            {
              kind: "p",
              text: "\"Cookies\" in this document covers both traditional cookies and browser storage (localStorage and sessionStorage). Legally the two are subject to the same rules, and it is more honest to inventory them together than to hide behind the terminology.",
            },
            {
              kind: "note",
              tone: "info",
              title: "This may surprise you",
              text: "FaunaTV sets no tracking cookie of its own. Our analytics rely on a session identifier in sessionStorage that is erased when you close the tab. The only genuine third-party cookies are advertising cookies. One point to carry into section 4, though: the only advertising network we use is Google AdSense, and it sets no advertising cookies until you consent.",
            },
          ],
        },
        {
          id: "essential",
          heading: "2. Category one: essential (no consent required)",
          blocks: [
            {
              kind: "p",
              text: "Without these the service does not function, and they cannot be switched off from within the site:",
            },
            {
              kind: "definitions",
              items: [
                {
                  term: "Supabase auth token",
                  text: "**Type:** localStorage · **Lifetime:** until sign-out or expiry · **Purpose:** keeping you signed in across pages. Does not exist for a signed-out visitor.",
                },
                {
                  term: "wl:lang",
                  text: "**Type:** localStorage · **Lifetime:** until you clear it · **Purpose:** remembering whether you chose Arabic or English so you are not asked on every visit.",
                },
                {
                  term: "wl:consent",
                  text: "**Type:** localStorage · **Lifetime:** 12 months · **Purpose:** remembering your decision about advertising cookies. Deleting it means we will ask you again. If you ignore the notice, we store only the time it appeared so it is not repeated within a week, and advertising cookies stay off.",
                },
              ],
            },
          ],
        },
        {
          id: "analytics",
          heading: "3. Category two: measurement (legitimate interests)",
          blocks: [
            {
              kind: "definitions",
              items: [
                {
                  term: "wl:analytics:session",
                  text: "**Type:** sessionStorage · **Lifetime:** until the tab closes · **Purpose:** linking the pages you viewed within one session so we can tell which parts of the archive are actually read. A random identifier that carries no name and cannot recognise you on a later visit.",
                },
                {
                  term: "wl:feed",
                  text: "**Type:** sessionStorage · **Lifetime:** until the tab closes · **Purpose:** caching archive data so it is not refetched on every navigation. Public content data, not data about you.",
                },
              ],
            },
            {
              kind: "p",
              text: "This category rests on our legitimate interest in understanding how the platform is used, and is deliberately built to be the minimum: no cookies, and no persistence across visits. What gets recorded is detailed in [[privacy]].",
            },
          ],
        },
        {
          id: "advertising",
          heading: "4. Category three: advertising",
          blocks: [
            {
              kind: "p",
              text: "We advertise through a single network, Google AdSense, and the cookies are your decision: until you consent, ads are non-personalised and set no advertising cookies.",
            },
            {
              kind: "p",
              text: "**Google AdSense — cookies and personalisation only with your consent.**",
            },
            {
              kind: "p",
              text: "The Google AdSense scripts load with the pages that show ads, but they run restricted until you accept. When you accept, Google and its vendors set cookies on their own domains to measure performance, prevent fraud, and serve advertising more relevant to you.",
            },
            {
              kind: "definitions",
              items: [
                {
                  term: "__gads / __gpi",
                  text: "**Set by:** Google · **Lifetime:** up to 13 months · **Purpose:** counting ad impressions and capping repetition, and distinguishing fraudulent requests.",
                },
                {
                  term: "_gcl_*",
                  text: "**Set by:** Google · **Lifetime:** up to 90 days · **Purpose:** measuring conversions attributed to an advertisement.",
                },
                {
                  term: "Google vendor cookies",
                  text: "**Set by:** Google's partner networks · **Lifetime:** varies · **Purpose:** ad selection and measurement. Google publishes the complete, current list on its advertising vendors page.",
                },
              ],
            },
            {
              kind: "note",
              tone: "info",
              title: "No advertising cookies before you decide",
              text: "We run Google Consent Mode denied by default: until you accept, no advertising cookie is set and no advertising identifier is sent. If you refuse, advertising remains possible but is non-personalised and carries no tracking cookies.",
            },
          ],
        },
        {
          id: "embeds",
          heading: "5. Embedded content",
          blocks: [
            {
              kind: "p",
              text: "Part of the film archive is embedded from third-party platforms, and each platform behaves differently with cookies (see the section on outside sources in [[copyright]]).",
            },
            {
              kind: "p",
              text: "YouTube films are served through youtube-nocookie.com, YouTube's privacy-enhanced domain: it sets no tracking cookie until you actually press play. Once you do, Google's privacy policy governs that session.",
            },
            {
              kind: "p",
              text: "Other platforms — Vimeo, Dailymotion, Facebook, the Internet Archive and others — do not all offer an equivalent enhanced domain, and some may set cookies as soon as their player loads in the page, before you press play. Those cookies are set by that third party under its own policy alone, and none of that data reaches us.",
            },
            {
              kind: "note",
              tone: "info",
              title: "What you can do about it",
              text: "A player only loads on a page that actually has a film on it — no page without a video loads one. If you want to prevent it entirely, your browser's third-party cookie settings stop them before they are set, which the next section explains.",
            },
          ],
        },
        {
          id: "control",
          heading: "6. How to control it",
          blocks: [
            {
              kind: "list",
              items: [
                "**On the site:** open the cookie preferences panel from the footer of any page and change your decision whenever you like. Withdrawal is immediate and applies to subsequent loads.",
                "**In your browser:** you can block or delete cookies entirely in your browser settings. Blocking the essential category may prevent you signing in.",
                "**In Google's settings:** you can configure personalised advertising at the level of your Google account, independently of your decision here.",
              ],
            },
            {
              kind: "p",
              text: "Refusing advertising cookies does not reduce the content available to you. The only trade-off is that advertising will be less relevant.",
            },
          ],
        },
        {
          id: "contact",
          heading: "7. Questions",
          blocks: [
            { kind: "contact", email: "privacy", label: "Questions about cookies and tracking" },
          ],
        },
      ],
    },
  },
};
