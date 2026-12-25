import type { LegalDoc } from "@/lib/legal/types";

export const privacy: LegalDoc = {
  slug: "privacy",
  group: "privacy",
  updated: "2026-08-08",
  related: ["cookies", "data-retention", "account-deletion", "children-privacy"],
  content: {
    ar: {
      title: "سياسة الخصوصية",
      short: "سياسة الخصوصية",
      summary:
        "ما تجمعه فاونا تيفي عنك بالضبط، ولماذا، وأين يُخزَّن، ومن يصل إليه — وكيف تمارس حقوقك في الوصول والتصحيح والحذف والاعتراض.",
      keywords: ["سياسة الخصوصية", "حماية البيانات", "GDPR", "الكوكيز", "فاونا تيفي"],
      sections: [
        {
          id: "overview",
          heading: "1. نظرة عامة",
          blocks: [
            {
              kind: "p",
              text: "هذه السياسة تشرح كيف تتعامل {{operator}} مع بياناتك الشخصية عند استخدامك لموقع faunatv.com. كُتبت لتصف النظام الفعلي المُشغَّل، لا نموذجًا عامًا — وحين يتغير النظام، تتغير معه.",
            },
            {
              kind: "note",
              tone: "info",
              title: "الخلاصة في ثلاث نقاط",
              text: "لا نبيع بياناتك ولا نتاجر بها. لا نستخدم كوكيز تتبّع خاصة بنا للتحليلات — نستعمل معرّف جلسة يُمحى بإغلاق التبويب. أهم بياناتك التي تغادر خوادمنا هي ما يجمعه شركاء الإعلان، ولك التحكم فيه من [[cookies]].",
            },
          ],
        },
        {
          id: "controller",
          heading: "2. المسؤول عن المعالجة والتواصل",
          blocks: [
            {
              kind: "p",
              text: "المسؤول عن معالجة بياناتك هي {{operator}}. لكل ما يخص الخصوصية، راسلنا على {{privacy}} — ونلتزم بالرد {{privacyTime}}.",
            },
            { kind: "contact", email: "privacy", label: "طلبات الخصوصية وحقوق أصحاب البيانات" },
          ],
        },
        {
          id: "what-we-collect",
          heading: "3. ما نجمعه بالتحديد",
          blocks: [
            { kind: "p", text: "نجمع أربع فئات فقط، ولا شيء غيرها:" },
          ],
          subsections: [
            {
              id: "account-data",
              heading: "3.1 بيانات الحساب",
              blocks: [
                {
                  kind: "list",
                  items: [
                    "**بريدك الإلكتروني** وكلمة مرور مُجزّأة (hashed) — تُدار عبر Supabase Auth ولا نرى كلمة المرور نفسها إطلاقًا.",
                    "**اسم العرض وصورة الملف الشخصي** إن أضفتهما.",
                    "**تفضيل اللغة** المحفوظ محليًا في متصفحك.",
                    "**تواريخ الإنشاء وآخر نشاط** على الحساب.",
                  ],
                },
                { kind: "p", text: "لا يتطلب تصفّح الأرشيف حسابًا. هذه الفئة لا توجد أصلًا للزائر غير المسجَّل." },
              ],
            },
            {
              id: "usage-data",
              heading: "3.2 بيانات الاستخدام (تحليلاتنا الداخلية)",
              blocks: [
                {
                  kind: "p",
                  text: "تحليلاتنا مكتوبة بأنفسنا وتُخزَّن في قاعدة بياناتنا مباشرة — لا Google Analytics ولا أي طرف ثالث للتحليلات. كل حدث يحمل:",
                },
                {
                  kind: "list",
                  items: [
                    "**معرّف جلسة عشوائي** يُولَّد في متصفحك ويُخزَّن في sessionStorage — ليس كوكي، ويُمحى تمامًا عند إغلاق التبويب، ولا يمكن ربطه بك عبر الزيارات.",
                    "**معرّف المستخدم** إن كنت مسجّل الدخول فقط؛ وإلا يبقى فارغًا.",
                    "**الصفحة** التي زرتها ونوع الحدث (زيارة، بحث، قياس أداء، خطأ).",
                    "**نص عبارة البحث** حين تستخدم البحث في الأرشيف، وعدد النتائج.",
                    "**بيانات الجهاز العامة:** نوعه (حاسوب/جوال/لوحي)، المتصفح، نظام التشغيل، أبعاد الشاشة، لغة المتصفح.",
                    "**مصدر الزيارة** (الرابط المُحيل، مصنَّفًا في فئات مثل «بحث Google» أو «مباشر»).",
                    "**الدولة والمدينة** كما تصلنا من ترويسات الحافة لدى مزوّد الاستضافة — لا نستدعي أي خدمة تحديد موقع ولا نستنتج موقعًا من عنوان IP.",
                  ],
                },
                {
                  kind: "note",
                  tone: "info",
                  title: "عنوان IP",
                  text: "يُستخدم عنوان IP لحظيًا للحد من إساءة الاستخدام (60 طلبًا في الدقيقة لكل عنوان) ولا يُكتب في سجلات التحليلات. قد يظهر في سجلات الخوادم التقنية لدى مزوّدي الاستضافة لفترة محدودة.",
                },
              ],
            },
            {
              id: "advertising-data",
              heading: "3.3 بيانات الإعلانات",
              blocks: [
                {
                  kind: "p",
                  text: "المحتوى المجاني مموّل بالإعلانات عبر Google AdSense. حين تُحمَّل الإعلانات، قد يجمع Google ومزوّدوه معرّفات كوكيز وبيانات جهاز لعرض إعلانات وقياس أدائها ومنع الاحتيال.",
                },
                {
                  kind: "p",
                  text: "هذه المعالجة يقوم بها Google بصفته مسؤولًا مستقلًا عن المعالجة، وتخضع لسياسات Google. نحن نتحكم فقط في ما إذا كانت النصوص البرمجية تُحمَّل أصلًا — وهذا ما تتحكم فيه أنت من [[cookies]].",
                },
              ],
            },
            {
              id: "communication-data",
              heading: "3.4 مراسلاتك",
              blocks: [
                {
                  kind: "p",
                  text: "حين تراسلنا (دعم، خصوصية، حقوق نشر، إبلاغ أمني)، نحتفظ برسالتك وعنوان بريدك وما أرفقته، بالقدر اللازم لمعالجة طلبك وإثبات أننا عالجناه.",
                },
              ],
            },
          ],
        },
        {
          id: "legal-basis",
          heading: "4. الأساس القانوني للمعالجة",
          blocks: [
            {
              kind: "p",
              text: "حيث تنطبق اللائحة الأوروبية العامة لحماية البيانات (GDPR) أو نظيرتها البريطانية، نعتمد على الأسس التالية:",
            },
            {
              kind: "definitions",
              items: [
                { term: "تنفيذ عقد", text: "بيانات الحساب والاشتراك — لا يمكننا تقديم الخدمة التي طلبتها بدونها." },
                { term: "المصلحة المشروعة", text: "التحليلات الداخلية المجمّعة، وأمن المنصة، ومنع إساءة الاستخدام. وازنّا هذه المصلحة مقابل خصوصيتك: لذلك لا نستخدم كوكيز تتبّع خاصة بنا، ونُبقي معرّف الجلسة قصير العمر." },
                { term: "الموافقة", text: "الإعلانات المخصّصة وأي كوكيز غير ضرورية. موافقتك اختيارية وقابلة للسحب في أي وقت من [[cookies]]." },
                { term: "التزام قانوني", text: "الاحتفاظ بالسجلات المالية والاستجابة للطلبات الرسمية المشروعة." },
              ],
            },
          ],
        },
        {
          id: "sharing",
          heading: "5. من يصل إلى بياناتك",
          blocks: [
            { kind: "p", text: "لا نبيع بياناتك الشخصية ولا نؤجّرها ولا نتاجر بها. نشاركها فقط مع مقدّمي الخدمات اللازمين لتشغيل المنصة:" },
            {
              kind: "definitions",
              items: [
                { term: "Supabase", text: "قاعدة البيانات والمصادقة وتخزين الملفات. هنا تعيش بيانات حسابك وسجلات التحليلات." },
                { term: "Vercel", text: "الاستضافة وتوصيل المحتوى. تمرّ الطلبات عبر بنيتها وتظهر في سجلاتها التقنية." },
                { term: "Google AdSense", text: "عرض الإعلانات على المحتوى المجاني — بصفته مسؤولًا مستقلًا عن المعالجة." },
                { term: "YouTube", text: "تشغيل الأفلام المضمّنة. نستخدم نطاق الخصوصية المعزّز (youtube-nocookie.com)، فلا تُوضع كوكيز حتى تُشغّل الفيديو." },
                {
                  term: "Paymob",
                  text: "مزوّد الدفع الذي يعالج اشتراكات بريميوم المدفوعة. تتم عملية الدفع بالكامل على صفحته، فلا تمرّ بيانات بطاقتك عبر خوادمنا ولا نراها إطلاقًا. نحتفظ لدينا بسجل العملية فقط: المبلغ والعملة والحالة ومعرّفات العملية لديه، مرتبطة بحسابك.",
                },
              ],
            },
            {
              kind: "p",
              text: "قد نفصح عن بيانات إذا ألزمنا القانون بذلك، أو لحماية حقوقنا أو سلامة شخص. وإذا انتقلت ملكية المنصة، تنتقل البيانات ضمن الصفقة مع إشعارك مسبقًا.",
            },
          ],
        },
        {
          id: "transfers",
          heading: "6. النقل الدولي للبيانات",
          blocks: [
            {
              kind: "p",
              text: "مزوّدونا يشغّلون بنية تحتية عالمية، وقد تُعالَج بياناتك أو تُخزَّن خارج بلدك — بما في ذلك داخل الاتحاد الأوروبي والولايات المتحدة.",
            },
            {
              kind: "p",
              text: "حيث تنطبق GDPR، يتم النقل استنادًا إلى البنود التعاقدية القياسية المعتمدة من المفوضية الأوروبية أو إلى قرار كفاية سارٍ.",
            },
          ],
        },
        {
          id: "retention",
          heading: "7. مدة الاحتفاظ",
          blocks: [
            {
              kind: "p",
              text: "نحتفظ بكل فئة للمدة اللازمة لغرضها فقط. الجداول التفصيلية — لكل فئة مدة محددة وسبب — في [[data-retention]].",
            },
            {
              kind: "list",
              items: [
                "بيانات الحساب: طوال بقاء الحساب، ثم تُحذف وفق [[account-deletion]].",
                "سجلات التحليلات: 24 شهرًا، ثم تُحذف أو تُجمَّع بلا أي معرّف.",
                "المراسلات: 24 شهرًا من إغلاق الطلب.",
                "السجلات المالية: المدة التي يفرضها القانون الضريبي المطبّق.",
              ],
            },
          ],
        },
        {
          id: "your-rights",
          heading: "8. حقوقك",
          blocks: [
            { kind: "p", text: "أينما كنت، نمنحك الحقوق التالية — لا نقصرها على المقيمين في نطاق GDPR:" },
            {
              kind: "list",
              items: [
                "**الوصول:** الحصول على نسخة من بياناتك التي نحتفظ بها.",
                "**التصحيح:** تصحيح ما هو غير دقيق.",
                "**الحذف:** حذف حسابك وبياناتك — راجع [[account-deletion]].",
                "**النقل:** استلام بياناتك بصيغة منظّمة قابلة للقراءة آليًا (JSON).",
                "**الاعتراض والتقييد:** الاعتراض على معالجة قائمة على المصلحة المشروعة، أو طلب تقييدها.",
                "**سحب الموافقة:** في أي وقت، دون أن يؤثر ذلك على مشروعية ما تم قبل السحب.",
                "**عدم الخضوع لقرار آلي:** لا نتخذ قرارات ذات أثر قانوني عليك بشكل آلي بحت.",
              ],
            },
            {
              kind: "p",
              text: "لممارسة أي حق، استخدم نموذج طلبات الخصوصية أو راسل {{privacy}}. نرد {{privacyTime}}، ولا نفرض رسومًا إلا على الطلبات المتكررة بوضوح دون مبرر.",
            },
            {
              kind: "p",
              text: "إن لم تقتنع بردنا، يحق لك التقدّم بشكوى إلى سلطة حماية البيانات المختصة في بلدك.",
            },
          ],
          subsections: [
            {
              id: "ccpa",
              heading: "8.1 حقوق إضافية لسكان كاليفورنيا",
              blocks: [
                {
                  kind: "p",
                  text: "بموجب قانون خصوصية المستهلك في كاليفورنيا (CCPA/CPRA)، لك أن تعرف الفئات التي نجمعها والغرض منها، وأن تطلب حذفها أو تصحيحها، وألّا تتعرض لمعاملة تمييزية لممارستك هذه الحقوق.",
                },
                {
                  kind: "p",
                  text: "نحن **لا نبيع** بياناتك الشخصية بالمعنى المتعارف عليه. غير أن مشاركة معرّفات الإعلانات مع شركاء الإعلان قد تُصنَّف «مشاركة لأغراض إعلانية سلوكية عابرة للسياقات» بموجب CPRA — ويمكنك إيقافها بالكامل برفض الكوكيز الإعلانية من [[cookies]].",
                },
              ],
            },
          ],
        },
        {
          id: "children",
          heading: "9. خصوصية الأطفال",
          blocks: [
            {
              kind: "p",
              text: "المنصة ليست موجّهة للأطفال دون 13 عامًا، ولا نجمع بياناتهم عن قصد. التفاصيل الكاملة — بما في ذلك ما نفعله عند اكتشاف حساب لطفل — في [[children-privacy]].",
            },
          ],
        },
        {
          id: "security",
          heading: "10. أمن البيانات",
          blocks: [
            {
              kind: "p",
              text: "نطبّق ضوابط تقنية وتنظيمية: التشفير أثناء النقل (HTTPS مع HSTS)، وسياسة أمان محتوى صارمة، وأمان على مستوى الصف (RLS) في قاعدة البيانات، وحدود معدّل على نقاط النهاية العامة. التفاصيل وآلية الإبلاغ عن ثغرة في [[security]].",
            },
            {
              kind: "p",
              text: "لا يوجد نظام آمن تمامًا. عند وقوع خرق يُرجَّح أن يعرّض حقوقك لخطر، نُخطر السلطة المختصة خلال 72 ساعة ونُخطرك دون تأخير غير مبرر.",
            },
          ],
        },
        {
          id: "changes",
          heading: "11. تعديل هذه السياسة",
          blocks: [
            {
              kind: "p",
              text: "قد نُحدّث هذه السياسة. يظهر تاريخ آخر تحديث أعلى الصفحة، وعند التغييرات الجوهرية نُخطر أصحاب الحسابات مسبقًا ونطلب موافقة جديدة حيث يوجب القانون ذلك.",
            },
          ],
        },
      ],
    },
    en: {
      title: "Privacy Policy",
      short: "Privacy Policy",
      summary:
        "Exactly what FaunaTV collects about you, why, where it is stored and who reaches it — and how to exercise your rights of access, correction, deletion and objection.",
      keywords: ["privacy policy", "data protection", "GDPR", "CCPA", "cookies", "FaunaTV"],
      sections: [
        {
          id: "overview",
          heading: "1. Overview",
          blocks: [
            {
              kind: "p",
              text: "This policy explains how {{operator}} handles your personal data when you use faunatv.com. It is written to describe the system actually running, not a generic template — and when the system changes, this changes with it.",
            },
            {
              kind: "note",
              tone: "info",
              title: "The short version",
              text: "We do not sell or trade your data. We use no analytics cookies of our own — we use a session identifier that is erased when you close the tab. The data of yours that most meaningfully leaves our servers is what advertising partners collect, and you control that from [[cookies]].",
            },
          ],
        },
        {
          id: "controller",
          heading: "2. Controller and contact",
          blocks: [
            {
              kind: "p",
              text: "The controller of your data is {{operator}}. For anything privacy-related, write to {{privacy}} — we commit to responding {{privacyTime}}.",
            },
            { kind: "contact", email: "privacy", label: "Privacy requests and data subject rights" },
          ],
        },
        {
          id: "what-we-collect",
          heading: "3. What we collect, precisely",
          blocks: [
            { kind: "p", text: "There are four categories, and nothing outside them:" },
          ],
          subsections: [
            {
              id: "account-data",
              heading: "3.1 Account data",
              blocks: [
                {
                  kind: "list",
                  items: [
                    "**Your email address** and a hashed password — handled by Supabase Auth; we never see the password itself.",
                    "**Display name and profile image**, if you add them.",
                    "**Language preference**, stored locally in your browser.",
                    "**Creation and last-activity timestamps** on the account.",
                  ],
                },
                { kind: "p", text: "Browsing the archive requires no account. For a signed-out visitor this category does not exist at all." },
              ],
            },
            {
              id: "usage-data",
              heading: "3.2 Usage data (our own analytics)",
              blocks: [
                {
                  kind: "p",
                  text: "Our analytics are written by us and stored directly in our own database — there is no Google Analytics and no third-party analytics provider. Each event carries:",
                },
                {
                  kind: "list",
                  items: [
                    "**A random session identifier** generated in your browser and held in sessionStorage — not a cookie, erased entirely when you close the tab, and not linkable to you across visits.",
                    "**A user ID**, only if you are signed in; otherwise it stays empty.",
                    "**The page** you viewed and the event type (pageview, search, performance measurement, error).",
                    "**The text of your search query** when you use archive search, and the number of results.",
                    "**Coarse device data:** type (desktop/mobile/tablet), browser, operating system, screen dimensions, browser language.",
                    "**Traffic source** (the referring link, bucketed into categories such as \"Google search\" or \"direct\").",
                    "**Country and city** as supplied by our host's edge headers — we call no geolocation service and infer no location from an IP address.",
                  ],
                },
                {
                  kind: "note",
                  tone: "info",
                  title: "IP addresses",
                  text: "Your IP address is used transiently to limit abuse (60 requests per minute per address) and is not written into analytics records. It may appear in our providers' technical server logs for a limited period.",
                },
              ],
            },
            {
              id: "advertising-data",
              heading: "3.3 Advertising data",
              blocks: [
                {
                  kind: "p",
                  text: "Free Content is funded by advertising through Google AdSense. When ads load, Google and its vendors may collect cookie identifiers and device data to serve ads, measure their performance and prevent fraud.",
                },
                {
                  kind: "p",
                  text: "That processing is carried out by Google as an independent controller and is governed by Google's own policies. We control only whether those scripts load at all — and that is what you control from [[cookies]].",
                },
              ],
            },
            {
              id: "communication-data",
              heading: "3.4 Your correspondence",
              blocks: [
                {
                  kind: "p",
                  text: "When you write to us (support, privacy, copyright, a security report), we keep your message, your address and any attachments for as long as needed to handle your request and to evidence that we handled it.",
                },
              ],
            },
          ],
        },
        {
          id: "legal-basis",
          heading: "4. Legal basis for processing",
          blocks: [
            {
              kind: "p",
              text: "Where the EU GDPR or UK GDPR applies, we rely on the following bases:",
            },
            {
              kind: "definitions",
              items: [
                { term: "Performance of a contract", text: "Account and subscription data — we cannot provide the service you asked for without it." },
                { term: "Legitimate interests", text: "Aggregate internal analytics, platform security and abuse prevention. We balanced that interest against your privacy: which is why we use no analytics cookies of our own and keep the session identifier short-lived." },
                { term: "Consent", text: "Personalised advertising and any non-essential cookie. Your consent is optional and withdrawable at any time from [[cookies]]." },
                { term: "Legal obligation", text: "Retaining financial records and responding to lawful official requests." },
              ],
            },
          ],
        },
        {
          id: "sharing",
          heading: "5. Who reaches your data",
          blocks: [
            { kind: "p", text: "We do not sell, rent or trade your personal data. We share it only with the providers needed to run the platform:" },
            {
              kind: "definitions",
              items: [
                { term: "Supabase", text: "Database, authentication and file storage. Your account data and analytics records live here." },
                { term: "Vercel", text: "Hosting and content delivery. Requests pass through their infrastructure and appear in their technical logs." },
                { term: "Google AdSense", text: "Serving advertising on Free Content — as an independent controller." },
                { term: "YouTube", text: "Playing embedded films. We use the privacy-enhanced domain (youtube-nocookie.com), so no cookies are set until you start a video." },
                {
                  term: "Paymob",
                  text: "The payment provider handling paid Premium subscriptions. Payment is completed entirely on their page, so your card details never pass through our servers and are never seen by us. What we retain is the transaction record only: the amount, the currency, its status, and their identifiers for it, linked to your account.",
                },
              ],
            },
            {
              kind: "p",
              text: "We may disclose data where the law compels us, or to protect our rights or someone's safety. If ownership of the platform transfers, data transfers with it, on prior notice to you.",
            },
          ],
        },
        {
          id: "transfers",
          heading: "6. International transfers",
          blocks: [
            {
              kind: "p",
              text: "Our providers run global infrastructure, and your data may be processed or stored outside your country — including in the European Union and the United States.",
            },
            {
              kind: "p",
              text: "Where the GDPR applies, transfers are made under the European Commission's Standard Contractual Clauses or an applicable adequacy decision.",
            },
          ],
        },
        {
          id: "retention",
          heading: "7. How long we keep it",
          blocks: [
            {
              kind: "p",
              text: "Each category is kept only as long as its purpose requires. The detailed schedule — a defined period and a reason for every category — is in [[data-retention]].",
            },
            {
              kind: "list",
              items: [
                "Account data: for the life of the account, then deleted per [[account-deletion]].",
                "Analytics records: 24 months, then deleted or aggregated beyond any identifier.",
                "Correspondence: 24 months from closure of the request.",
                "Financial records: the period required by applicable tax law.",
              ],
            },
          ],
        },
        {
          id: "your-rights",
          heading: "8. Your rights",
          blocks: [
            { kind: "p", text: "We extend the following rights to you wherever you are — we do not restrict them to residents of GDPR territories:" },
            {
              kind: "list",
              items: [
                "**Access:** obtain a copy of the data we hold about you.",
                "**Rectification:** correct anything inaccurate.",
                "**Erasure:** delete your account and your data — see [[account-deletion]].",
                "**Portability:** receive your data in a structured, machine-readable format (JSON).",
                "**Objection and restriction:** object to processing based on legitimate interests, or ask us to restrict it.",
                "**Withdraw consent:** at any time, without affecting the lawfulness of processing before withdrawal.",
                "**Not to be subject to automated decisions:** we make no purely automated decisions with legal effect on you.",
              ],
            },
            {
              kind: "p",
              text: "To exercise any right, use the privacy request form or write to {{privacy}}. We respond {{privacyTime}}, and charge nothing except for requests that are clearly repetitive and unfounded.",
            },
            {
              kind: "p",
              text: "If our response does not satisfy you, you have the right to complain to the data protection authority in your country.",
            },
          ],
          subsections: [
            {
              id: "ccpa",
              heading: "8.1 Additional rights for California residents",
              blocks: [
                {
                  kind: "p",
                  text: "Under the California Consumer Privacy Act (CCPA/CPRA) you may know the categories we collect and why, request their deletion or correction, and not be treated differently for exercising those rights.",
                },
                {
                  kind: "p",
                  text: "We do **not** sell your personal information in the ordinary sense. However, sharing advertising identifiers with advertising partners may qualify as \"sharing for cross-context behavioural advertising\" under the CPRA — and you can stop it entirely by refusing advertising cookies in [[cookies]].",
                },
              ],
            },
          ],
        },
        {
          id: "children",
          heading: "9. Children's privacy",
          blocks: [
            {
              kind: "p",
              text: "The platform is not directed at children under 13 and we do not knowingly collect their data. The full detail — including what we do when we discover a child's account — is in [[children-privacy]].",
            },
          ],
        },
        {
          id: "security",
          heading: "10. Security of your data",
          blocks: [
            {
              kind: "p",
              text: "We apply technical and organisational controls: encryption in transit (HTTPS with HSTS), a strict Content Security Policy, row-level security in the database, and rate limits on public endpoints. The detail, and how to report a vulnerability, is in [[security]].",
            },
            {
              kind: "p",
              text: "No system is perfectly secure. In the event of a breach likely to put your rights at risk, we notify the competent authority within 72 hours and inform you without undue delay.",
            },
          ],
        },
        {
          id: "changes",
          heading: "11. Changes to this policy",
          blocks: [
            {
              kind: "p",
              text: "We may update this policy. The date of the last update appears at the top of the page, and for material changes we notify account holders in advance and seek fresh consent where the law requires it.",
            },
          ],
        },
      ],
    },
  },
};
