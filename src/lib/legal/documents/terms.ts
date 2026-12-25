import type { LegalDoc } from "@/lib/legal/types";

export const terms: LegalDoc = {
  slug: "terms",
  group: "agreement",
  updated: "2026-08-30",
  related: ["terms-of-use", "acceptable-use", "privacy", "disclaimer"],
  content: {
    ar: {
      title: "الشروط والأحكام",
      short: "الشروط والأحكام",
      summary:
        "الاتفاقية الأساسية بينك وبين فاونا تيفي: من يحق له استخدام المنصة، وكيف تعمل الحسابات، ولماذا الخدمة مجانية بالكامل، وحدود مسؤوليتنا ومسؤوليتك.",
      keywords: ["الشروط والأحكام", "اتفاقية المستخدم", "خدمة مجانية", "فاونا تيفي"],
      sections: [
        {
          id: "acceptance",
          heading: "1. قبول هذه الشروط",
          blocks: [
            {
              kind: "p",
              text: "فاونا تيفي أرشيف وثائقي رقمي يوثّق قصص الحياة البرية، تديره {{operator}}. باستخدامك للمنصة — سواء بتصفّح صفحة واحدة أو بإنشاء حساب — فإنك تقرّ بأنك قرأت هذه الشروط ووافقت على الالتزام بها.",
            },
            {
              kind: "p",
              text: "إذا كنت لا توافق على أي بند من هذه الشروط، فالتصرف الصحيح هو التوقف عن استخدام المنصة. لا يوجد استخدام مسموح به خارج نطاق هذه الاتفاقية.",
            },
            {
              kind: "p",
              text: "تشكّل هذه الوثيقة، مع [[terms-of-use]] و[[acceptable-use]] و[[privacy]] و[[disclaimer]]، الاتفاقية الكاملة بيننا. وعند وجود تعارض ظاهري بين هذه الوثيقة وأي وثيقة أخرى في شأن الاتفاقية نفسها (الحسابات، أو كلفة الخدمة، أو المسؤولية)، تسود هذه الوثيقة.",
            },
          ],
        },
        {
          id: "definitions",
          heading: "2. تعريفات",
          blocks: [
            {
              kind: "definitions",
              items: [
                { term: "المنصة", text: "موقع faunatv.com وجميع نطاقاته الفرعية، وأي تطبيق جوال رسمي نصدره مستقبلًا." },
                { term: "المحتوى", text: "كل ما تنشره المنصة: النصوص والصور والأفلام الوثائقية والخطوط الزمنية وبيانات الأساطير." },
                { term: "المحتوى المجاني", text: "المحتوى كله. فاونا تيفي مجانية بالكامل، والموقع مموَّل بالإعلانات وحدها — انظر البند 5." },
                { term: "محتوى المستخدم", text: "أي مادة ترسلها أو تنشرها أنت عبر المنصة، بما في ذلك التعليقات ومحتوى الملف الشخصي." },
                { term: "الحساب", text: "سجل التسجيل الشخصي الذي تنشئه للوصول إلى المزايا التي تتطلب هوية." },
              ],
            },
          ],
        },
        {
          id: "eligibility",
          heading: "3. الأهلية والعمر",
          blocks: [
            {
              kind: "p",
              text: "يجب أن يكون عمرك 16 عامًا فأكثر لإنشاء حساب على فاونا تيفي. وإذا كان عمرك أقل من 18 عامًا، فيلزم أن يكون استخدامك بعلم وليّ أمرك وموافقته، علمًا بأن الخدمة مجانية ولا ينشأ عنها أي التزام مالي.",
            },
            {
              kind: "p",
              text: "لا يتطلب تصفّح المحتوى المجاني حسابًا، لكن المنصة ليست موجّهة إلى الأطفال دون 13 عامًا، ولا نجمع عن قصد بيانات منهم. راجع [[privacy]] لتفاصيل ما نفعله إذا اكتشفنا ذلك.",
            },
            {
              kind: "p",
              text: "لا يحق لك استخدام المنصة إذا كنا قد أنهينا حسابك سابقًا بسبب مخالفة، أو إذا كان القانون المطبّق عليك يمنعك من ذلك.",
            },
          ],
        },
        {
          id: "accounts",
          heading: "4. الحسابات وأمنها",
          blocks: [
            {
              kind: "p",
              text: "أنت مسؤول عن دقة البيانات التي تقدّمها عند التسجيل، وعن سرية كلمة المرور، وعن كل نشاط يجري عبر حسابك — سواء أذنت به أم لا. الحساب شخصي وغير قابل للنقل أو البيع أو المشاركة.",
            },
            {
              kind: "p",
              text: "أبلِغنا فورًا عبر {{support}} إذا اشتبهت في وصول غير مصرّح به إلى حسابك. لن نكون مسؤولين عن خسارة نشأت عن تأخرك في الإبلاغ.",
            },
            {
              kind: "p",
              text: "يجوز لنا تعليق حساب أو إنهاؤه إذا وجدنا أسبابًا معقولة تشير إلى مخالفة هذه الشروط أو [[acceptable-use]]، أو إلى نشاط احتيالي، أو إلى خطر أمني على مستخدمين آخرين.",
            },
          ],
        },
        {
          id: "subscriptions",
          heading: "5. الخدمة مجانية",
          blocks: [
            {
              kind: "p",
              text: "فاونا تيفي مجانية بالكامل. كل ما يُنشر على الموقع — الأساطير وقصصها وفصولها وفيديوهاتها وخطوطها الزمنية، والموسوعة والمقارنات والأحداث والمقالات — متاح لكل زائر دون اشتراك ودون أي مقابل مادي.",
            },
            {
              kind: "note",
              tone: "info",
              title: "لا مدفوعات على هذا الموقع",
              text: "**لا نبيع اشتراكات ولا محتوى، ولا نطلب بيانات بطاقة، ولا نعالج أي مدفوعات.** ولا توجد على الموقع صفحة دفع ولا سلة شراء ولا أي مسار يؤدي إلى عملية شرائية. وإن طُلب منك دفع أي مبلغ في موضع يُنسب إلى فاونا تيفي، فهو ليس منّا — أبلغنا على {{support}}.",
            },
            {
              kind: "list",
              items: [
                "**لا شيء يُسترد:** لمّا كنا لا نتقاضى شيئًا، فلا توجد مبالغ تُسترد ولا سياسة استرداد تُطبَّق.",
                "**لا شيء يُلغى:** لا يوجد اشتراك قائم ولا تجديد تلقائي ولا خصم دوري، فليس هناك ما يُلغى.",
                "**الحساب اختياري ومجاني:** يمكنك تصفّح الموقع بالكامل دون تسجيل. وإن أنشأت حسابًا فهو مجاني ويظلّ كذلك، ويمكنك حذفه في أي وقت وفق [[privacy|سياسة الخصوصية]].",
                "**التمويل بالإعلانات:** الموقع مموَّل بالإعلانات وحدها، على النحو المبيّن في البند 6 وفي [[cookies|سياسة الكوكيز]].",
              ],
            },
            {
              kind: "p",
              text: "وقد نطرح خدمات مدفوعة مستقبلًا. وإن فعلنا، فلن يسري ذلك بأثر رجعي: تُحدَّث هذه الشروط أولًا، وتُنشر شروط دفع واسترداد وإلغاء واضحة، ولا تبدأ أي عملية شرائية قبل ذلك. والمحتوى المتاح مجانًا اليوم يبقى كما هو ما لم تُعدَّل هذه الشروط وفق البند 12.",
            },
          ],
        },
        {
          id: "advertising",
          heading: "6. الإعلانات",
          blocks: [
            {
              kind: "p",
              text: "المحتوى المجاني مموّل بالإعلانات، ونعرض إعلانات عبر Google AdSense وشبكات إعلانية أخرى قد نستخدمها مستقبلًا. الإعلانات تُختار وتُعرض من طرف ثالث ولا نراجع كل إعلان قبل ظهوره.",
            },
            {
              kind: "p",
              text: "لا يشكّل ظهور إعلان على المنصة تأييدًا منا للمعلن أو لما يعرضه، ولسنا طرفًا في أي معاملة تجريها مع معلن. راجع [[disclaimer]] و[[cookies]] لتفاصيل ذلك، بما في ذلك كيفية التحكم في الإعلانات المخصّصة.",
            },
            {
              kind: "p",
              text: "يُمنع منعًا باتًا التلاعب بالإعلانات — بالنقر الآلي أو بحثّ الآخرين على النقر أو بأي وسيلة تولّد انطباعات أو نقرات غير حقيقية.",
            },
          ],
        },
        {
          id: "user-content",
          heading: "7. محتوى المستخدم",
          blocks: [
            {
              kind: "p",
              text: "تحتفظ بملكية ما ترسله. وبإرسالك أي محتوى إلى المنصة، تمنحنا ترخيصًا عالميًا غير حصري ومجانيًا وقابلًا للترخيص من الباطن لاستضافته وعرضه وتخزينه وترجمته وتكييفه تقنيًا بالقدر اللازم لتشغيل المنصة وتقديمها.",
            },
            {
              kind: "p",
              text: "أنت تقرّ بأنك تملك الحقوق اللازمة على ما ترسله، وأنه لا ينتهك حقوق أحد. ينتهي الترخيص الممنوح لنا عند حذفك للمحتوى، باستثناء النسخ الاحتياطية التقنية التي تنتهي دورتها خلال مدة معقولة، وأي نسخ يلزمنا الاحتفاظ بها قانونًا.",
            },
            {
              kind: "p",
              text: "نحن لسنا ملزمين بمراجعة محتوى المستخدم مسبقًا، لكن يحق لنا إزالته إذا خالف [[community-guidelines]] أو [[acceptable-use]] أو القانون.",
            },
          ],
        },
        {
          id: "our-content",
          heading: "8. ملكيتنا الفكرية",
          blocks: [
            {
              kind: "p",
              text: "المحتوى والتصميم والشعارات والعلامات والبرمجيات على المنصة مملوكة لنا أو مرخّصة لنا، ومحمية بقوانين حق المؤلف والعلامات التجارية. لا يمنحك استخدامك للمنصة أي حق ملكية فيها.",
            },
            {
              kind: "p",
              text: "نمنحك ترخيصًا محدودًا وشخصيًا وغير تجاري وغير قابل للنقل بالوصول إلى المحتوى ومشاهدته للاستخدام الشخصي فقط. تفاصيل ما هو مسموح وما هو ممنوع في [[copyright]].",
            },
            {
              kind: "p",
              text: "**ليست كل الأفلام من إنتاجنا.** جزء من الأرشيف الوثائقي يُعرض من منصات وأطراف ثالثة — يوتيوب، فيميو، ديلي موشن، أرشيف الإنترنت وغيرها — أو بموجب ترخيص تجاري أو كملكية عامة. حقوق تلك الأعمال تبقى لأصحابها وحدهم، ولا يشملها الترخيص الممنوح لك في الفقرة السابقة إلا بقدر المشاهدة الشخصية. تفصيل ذلك في [[copyright]].",
            },
            {
              kind: "p",
              text: "حين يُعرض فيلم مضمّنًا من منصة أخرى فإنه يُشغَّل من خوادم تلك المنصة لا من خوادمنا، ويخضع أثناء التشغيل لشروطها وسياسة خصوصيتها إلى جانب شروطنا — بما في ذلك ما قد تضعه من ملفات تعريف ارتباط، وهو ما تشرحه [[cookies]]. ولأن الملف ليس عندنا، قد يختفي فيلم من المنصة إن حذفه صاحبه من مصدره.",
            },
          ],
        },
        {
          id: "availability",
          heading: "9. توافر الخدمة والتغييرات",
          blocks: [
            {
              kind: "p",
              text: "نسعى لإبقاء المنصة متاحة ومتماسكة، لكننا لا نضمن التشغيل دون انقطاع. قد نُجري صيانة أو نعدّل مزايا أو نوقف جزءًا من الخدمة، وسنسعى لإشعارك مسبقًا بالتغييرات الجوهرية في الخدمة.",
            },
            {
              kind: "p",
              text: "الأرشيف حيّ: قد تُضاف مواد أو تُحدَّث أو تُسحب — لأسباب تحريرية أو لانتهاء ترخيص أو استجابةً لطلب إزالة مشروع. لا نضمن بقاء أي عنصر محدّد متاحًا إلى الأبد.",
            },
          ],
        },
        {
          id: "warranties",
          heading: "10. إخلاء الضمانات",
          blocks: [
            {
              kind: "note",
              tone: "warning",
              title: "تُقدَّم الخدمة «كما هي»",
              text: "تُقدَّم المنصة ومحتواها «كما هي» و«كما تتوفر»، دون أي ضمان صريح أو ضمني، بما في ذلك ضمانات القابلية للتسويق أو الملاءمة لغرض معيّن أو عدم الانتهاك أو دقة المعلومات. لا شيء في هذا البند يستبعد ضمانًا لا يجوز استبعاده قانونًا.",
            },
            {
              kind: "p",
              text: "المحتوى الوثائقي على المنصة سردي وتعليمي بطبيعته وليس نصيحة مهنية من أي نوع. راجع [[disclaimer]] — وبوجه خاص التحذيرات المتعلقة بالسلامة قرب الحياة البرية.",
            },
          ],
        },
        {
          id: "liability",
          heading: "11. حدود المسؤولية",
          blocks: [
            {
              kind: "p",
              text: "إلى أقصى حد يسمح به القانون المطبّق، لا نتحمّل مسؤولية أي أضرار غير مباشرة أو تبعية أو عرضية أو تأديبية، ولا عن فقد أرباح أو بيانات أو سمعة، ناشئة عن استخدامك للمنصة أو تعذّر استخدامها.",
            },
            {
              kind: "p",
              text: "وفي جميع الأحوال، تقتصر مسؤوليتنا الإجمالية تجاهك عن أي مطالبة على المبلغ الذي دفعته لنا فعليًا خلال الاثني عشر شهرًا السابقة للواقعة، أو ما يعادل 50 دولارًا أمريكيًا إن لم تدفع شيئًا — أيهما أكبر.",
            },
            {
              kind: "p",
              text: "لا يحدّ هذا البند من المسؤولية عن الوفاة أو الإصابة الجسدية الناجمة عن إهمالنا، ولا عن الغش أو التدليس، ولا عن أي مسؤولية لا يجوز استبعادها أو تحديدها بموجب القانون المطبّق.",
            },
          ],
        },
        {
          id: "indemnity",
          heading: "12. التعويض",
          blocks: [
            {
              kind: "p",
              text: "توافق على تعويضنا عن أي مطالبة أو خسارة أو مصروفات معقولة (بما فيها أتعاب المحاماة) ترفعها جهة خارجية ضدنا وتكون ناشئة عن مخالفتك لهذه الشروط، أو عن محتوى أرسلته، أو عن استخدامك غير المشروع للمنصة.",
            },
          ],
        },
        {
          id: "termination",
          heading: "13. الإنهاء",
          blocks: [
            {
              kind: "p",
              text: "يمكنك إنهاء هذه الاتفاقية في أي وقت بحذف حسابك والتوقف عن استخدام المنصة. ويجوز لنا تعليق أو إنهاء وصولك عند مخالفة جوهرية لهذه الشروط، أو عند وجود التزام قانوني، أو عند إيقاف الخدمة.",
            },
            {
              kind: "p",
              text: "عند الإنهاء تسقط التراخيص الممنوحة لك، وتبقى سارية البنود التي تقتضي طبيعتها البقاء: الملكية الفكرية، وإخلاء الضمانات، وحدود المسؤولية، والتعويض، والقانون المطبّق.",
            },
          ],
        },
        {
          id: "changes",
          heading: "14. تعديل الشروط",
          blocks: [
            {
              kind: "p",
              text: "قد نُحدّث هذه الشروط لتعكس تغييرًا في الخدمة أو في القانون. يظهر تاريخ آخر تحديث أعلى هذه الصفحة، وسنُشعر أصحاب الحسابات بالتغييرات الجوهرية قبل سريانها بمدة معقولة.",
            },
            {
              kind: "p",
              text: "استمرارك في استخدام المنصة بعد سريان التعديل يُعدّ قبولًا به. وإن لم تقبله، فسبيلك هو إنهاء حسابك قبل تاريخ السريان.",
            },
          ],
        },
        {
          id: "governing-law",
          heading: "15. القانون المطبّق وتسوية النزاعات",
          blocks: [
            {
              kind: "p",
              text: "تخضع هذه الشروط لقوانين {{country}} وتُفسَّر وفقًا لها، وتختص {{courts}} بنظر أي نزاع ينشأ عنها — دون الإخلال بحقك، إن كنت مستهلكًا، في اللجوء إلى محاكم محل إقامتك حيث يمنحك القانون ذلك الحق.",
            },
            {
              kind: "p",
              text: "قبل اللجوء إلى القضاء، نطلب منك مراسلتنا على {{legal}} لمنح فرصة حقيقية لتسوية ودّية خلال 30 يومًا. معظم الخلافات تُحلّ عند هذه الخطوة.",
            },
          ],
        },
        {
          id: "general",
          heading: "16. أحكام عامة",
          blocks: [
            {
              kind: "list",
              items: [
                "**الاستقلالية:** إذا بطل بند، تبقى بقية البنود سارية، ويُستبدل البند الباطل بأقرب بند صحيح إلى مقصده.",
                "**عدم التنازل:** عدم استعمالنا لحق ما لا يُعدّ تنازلًا عنه.",
                "**الحوالة:** لا يجوز لك التنازل عن حقوقك بموجب هذه الاتفاقية دون موافقتنا الكتابية؛ ويجوز لنا التنازل عنها في إطار عملية اندماج أو بيع أصول مع إشعارك.",
                "**اللغة:** تُنشر هذه الشروط بالعربية والإنجليزية. وعند اختلاف التفسير، يُعتد بالنص العربي.",
                "**الإشعارات:** تُرسل الإشعارات الرسمية إلينا على {{legal}}، وإليك على البريد المرتبط بحسابك.",
              ],
            },
          ],
        },
        {
          id: "contact",
          heading: "17. التواصل",
          blocks: [
            { kind: "contact", email: "legal", label: "الاستفسارات القانونية والتعاقدية" },
            { kind: "contact", email: "support", label: "الحساب والدعم الفني" },
            { kind: "contact", email: "copyright", label: "حقوق النشر وطلبات الإزالة" },
          ],
        },
      ],
    },
    en: {
      title: "Terms & Conditions",
      short: "Terms & Conditions",
      summary:
        "The core agreement between you and FaunaTV: who may use the platform, how accounts work, why the service is entirely free, and the limits of our liability and yours.",
      keywords: ["terms and conditions", "user agreement", "free service", "FaunaTV"],
      sections: [
        {
          id: "acceptance",
          heading: "1. Acceptance of these Terms",
          blocks: [
            {
              kind: "p",
              text: "FaunaTV is a digital documentary archive of wildlife stories, operated by {{operator}}. By using the platform — whether that means reading a single page or creating an account — you confirm that you have read these Terms and agree to be bound by them.",
            },
            {
              kind: "p",
              text: "If you do not agree to any part of these Terms, the correct course is to stop using the platform. There is no permitted use of FaunaTV outside this agreement.",
            },
            {
              kind: "p",
              text: "This document, together with [[terms-of-use]], [[acceptable-use]], [[privacy]] and [[disclaimer]], forms the entire agreement between us. Where this document and another appear to conflict on the agreement itself — accounts, what the service costs, liability — this document prevails.",
            },
          ],
        },
        {
          id: "definitions",
          heading: "2. Definitions",
          blocks: [
            {
              kind: "definitions",
              items: [
                { term: "Platform", text: "faunatv.com, all of its subdomains, and any official mobile application we may release." },
                { term: "Content", text: "Everything the platform publishes: text, images, documentary films, timelines and legend records." },
                { term: "Free Content", text: "All of the Content. FaunaTV is entirely free and the site is funded by advertising alone — see section 5." },
                { term: "User Content", text: "Anything you submit or post through the platform, including comments and profile material." },
                { term: "Account", text: "The personal registration record you create to reach features that require an identity." },
              ],
            },
          ],
        },
        {
          id: "eligibility",
          heading: "3. Eligibility and age",
          blocks: [
            {
              kind: "p",
              text: "You must be 16 or older to create a FaunaTV account. If you are under 18, your use must be with the knowledge and consent of a parent or guardian, though the service is free and creates no financial commitment.",
            },
            {
              kind: "p",
              text: "Browsing Free Content requires no account, but the platform is not directed at children under 13 and we do not knowingly collect their data. [[privacy]] explains what we do if we discover that we have.",
            },
            {
              kind: "p",
              text: "You may not use the platform if we have previously terminated your account for a violation, or if applicable law prohibits you from doing so.",
            },
          ],
        },
        {
          id: "accounts",
          heading: "4. Accounts and security",
          blocks: [
            {
              kind: "p",
              text: "You are responsible for the accuracy of the details you register with, for keeping your password confidential, and for all activity that occurs under your account — whether or not you authorised it. Accounts are personal and may not be transferred, sold or shared.",
            },
            {
              kind: "p",
              text: "Tell us immediately at {{support}} if you suspect unauthorised access to your account. We are not liable for losses arising from a delay in reporting.",
            },
            {
              kind: "p",
              text: "We may suspend or terminate an account where we have reasonable grounds to believe it has breached these Terms or [[acceptable-use]], is being used fraudulently, or presents a security risk to other users.",
            },
          ],
        },
        {
          id: "subscriptions",
          heading: "5. The service is free",
          blocks: [
            {
              kind: "p",
              text: "FaunaTV is entirely free. Everything published on the site — legends and their stories, chapters, videos and timelines, along with the encyclopedia, comparisons, events and articles — is available to every visitor with no subscription and no payment of any kind.",
            },
            {
              kind: "note",
              tone: "info",
              title: "No payments are taken on this site",
              text: "**We sell no subscriptions and no content, we ask for no card details, and we process no payments.** There is no checkout page, no basket, and no path on this site that leads to a purchase. If you are ever asked to pay for something presented as FaunaTV, it is not us — please report it to {{support}}.",
            },
            {
              kind: "list",
              items: [
                "**Nothing to refund:** as we charge nothing, there are no amounts to return and no refund policy to apply.",
                "**Nothing to cancel:** there is no active subscription, no automatic renewal and no recurring charge, so there is nothing to cancel.",
                "**An account is optional and free:** you can read the whole site without registering. If you do create an account it is free and stays free, and you may delete it at any time under the [[privacy|Privacy Policy]].",
                "**Funded by advertising:** the site is funded by advertising alone, as set out in section 6 and in the [[cookies|Cookie Policy]].",
              ],
            },
            {
              kind: "p",
              text: "We may introduce paid services in future. If we do, it will not apply retroactively: these Terms will be updated first, clear payment, refund and cancellation terms will be published, and no purchase flow will exist before then. Content available free today remains so unless these Terms are amended under section 12.",
            },
          ],
        },
        {
          id: "advertising",
          heading: "6. Advertising",
          blocks: [
            {
              kind: "p",
              text: "Free Content is funded by advertising. We serve ads through Google AdSense and may use other advertising networks in future. Ads are selected and delivered by third parties, and we do not review every advertisement before it appears.",
            },
            {
              kind: "p",
              text: "An advertisement appearing on the platform is not an endorsement by us of the advertiser or what it offers, and we are not a party to any transaction you enter into with an advertiser. See [[disclaimer]] and [[cookies]] for the detail, including how to control personalised advertising.",
            },
            {
              kind: "p",
              text: "Manipulating advertisements is strictly prohibited — whether by automated clicking, encouraging others to click, or any other means of generating impressions or clicks that are not genuine.",
            },
          ],
        },
        {
          id: "user-content",
          heading: "7. User Content",
          blocks: [
            {
              kind: "p",
              text: "You keep ownership of what you submit. By submitting Content to the platform you grant us a worldwide, non-exclusive, royalty-free, sublicensable licence to host, display, store, translate and technically adapt it to the extent needed to operate and deliver the platform.",
            },
            {
              kind: "p",
              text: "You confirm that you hold the rights necessary to submit it and that it infringes nobody's rights. The licence you grant us ends when you delete the Content, except for technical backups that expire on their ordinary cycle and any copy we are legally required to retain.",
            },
            {
              kind: "p",
              text: "We are not obliged to review User Content in advance, but we may remove it where it breaches [[community-guidelines]], [[acceptable-use]] or the law.",
            },
          ],
        },
        {
          id: "our-content",
          heading: "8. Our intellectual property",
          blocks: [
            {
              kind: "p",
              text: "The Content, design, logos, marks and software on the platform are owned by or licensed to us and are protected by copyright and trade mark law. Using the platform grants you no ownership in any of it.",
            },
            {
              kind: "p",
              text: "We grant you a limited, personal, non-commercial, non-transferable licence to access and view the Content for your own use. [[copyright]] sets out precisely what is permitted and what is not.",
            },
            {
              kind: "p",
              text: "**Not every film is ours.** Part of the documentary archive is shown from third-party platforms — YouTube, Vimeo, Dailymotion, the Internet Archive and others — or under a commercial licence, or as public domain material. Rights in those works remain entirely with their owners, and the licence granted to you above extends to them only as far as personal viewing. [[copyright]] sets this out in detail.",
            },
            {
              kind: "p",
              text: "Where a film is embedded from another platform it streams from that platform's servers rather than ours, and during playback it is subject to that platform's terms and privacy policy alongside these terms — including any cookies it may set, which [[cookies]] explains. And because the file is not ours, a film may disappear from the platform if its owner deletes it at the source.",
            },
          ],
        },
        {
          id: "availability",
          heading: "9. Availability and changes to the service",
          blocks: [
            {
              kind: "p",
              text: "We work to keep the platform available and coherent, but we do not guarantee uninterrupted operation. We may carry out maintenance, modify features, or discontinue part of the service, and we will seek to give advance notice of material changes to the service.",
            },
            {
              kind: "p",
              text: "The archive is a living one: material may be added, revised or withdrawn — for editorial reasons, because a licence expired, or in response to a legitimate removal request. We do not guarantee that any particular item remains available indefinitely.",
            },
          ],
        },
        {
          id: "warranties",
          heading: "10. Disclaimer of warranties",
          blocks: [
            {
              kind: "note",
              tone: "warning",
              title: "The service is provided \"as is\"",
              text: "The platform and its Content are provided \"as is\" and \"as available\", without warranty of any kind, express or implied, including warranties of merchantability, fitness for a particular purpose, non-infringement, or accuracy of information. Nothing here excludes a warranty that cannot lawfully be excluded.",
            },
            {
              kind: "p",
              text: "The documentary Content on the platform is narrative and educational in nature and is not professional advice of any kind. See [[disclaimer]] — in particular the warnings about safety around wildlife.",
            },
          ],
        },
        {
          id: "liability",
          heading: "11. Limitation of liability",
          blocks: [
            {
              kind: "p",
              text: "To the fullest extent permitted by applicable law, we are not liable for indirect, consequential, incidental or punitive damages, nor for loss of profit, data or reputation, arising from your use of the platform or inability to use it.",
            },
            {
              kind: "p",
              text: "In all cases our total aggregate liability to you for any claim is limited to the amount you actually paid us in the twelve months preceding the event, or the equivalent of USD 50 if you paid nothing — whichever is greater.",
            },
            {
              kind: "p",
              text: "Nothing in this clause limits liability for death or personal injury caused by our negligence, for fraud or fraudulent misrepresentation, or for any liability that cannot lawfully be excluded or limited.",
            },
          ],
        },
        {
          id: "indemnity",
          heading: "12. Indemnity",
          blocks: [
            {
              kind: "p",
              text: "You agree to indemnify us against any third-party claim, loss or reasonable expense (including legal fees) brought against us and arising from your breach of these Terms, from Content you submitted, or from your unlawful use of the platform.",
            },
          ],
        },
        {
          id: "termination",
          heading: "13. Termination",
          blocks: [
            {
              kind: "p",
              text: "You may end this agreement at any time by deleting your account and ceasing to use the platform. We may suspend or terminate your access on a material breach of these Terms, where a legal obligation requires it, or if the service is discontinued.",
            },
            {
              kind: "p",
              text: "On termination the licences granted to you lapse. Clauses that by their nature should survive do so: intellectual property, disclaimer of warranties, limitation of liability, indemnity and governing law.",
            },
          ],
        },
        {
          id: "changes",
          heading: "14. Changes to these Terms",
          blocks: [
            {
              kind: "p",
              text: "We may update these Terms to reflect a change in the service or in the law. The date of the last update appears at the top of this page, and we will notify account holders of material changes a reasonable time before they take effect.",
            },
            {
              kind: "p",
              text: "Continuing to use the platform after a change takes effect constitutes acceptance of it. If you do not accept it, your remedy is to terminate your account before the effective date.",
            },
          ],
        },
        {
          id: "governing-law",
          heading: "15. Governing law and disputes",
          blocks: [
            {
              kind: "p",
              text: "These Terms are governed by and construed in accordance with the laws of {{country}}, and {{courts}} have jurisdiction over any dispute arising from them — without prejudice to your right, if you are a consumer, to bring proceedings in the courts of your place of residence where the law gives you that right.",
            },
            {
              kind: "p",
              text: "Before going to court, we ask you to write to us at {{legal}} so there is a genuine opportunity to resolve the matter within 30 days. Most disagreements are settled at that step.",
            },
          ],
        },
        {
          id: "general",
          heading: "16. General",
          blocks: [
            {
              kind: "list",
              items: [
                "**Severability:** if a clause is held invalid, the remainder stays in force and the invalid clause is replaced by the valid one closest to its intent.",
                "**No waiver:** our not exercising a right is not a waiver of it.",
                "**Assignment:** you may not assign your rights under this agreement without our written consent; we may assign ours as part of a merger or sale of assets, on notice to you.",
                "**Language:** these Terms are published in Arabic and English. Where interpretation differs, the Arabic text prevails.",
                "**Notices:** formal notices to us go to {{legal}}; to you, to the email address on your account.",
              ],
            },
          ],
        },
        {
          id: "contact",
          heading: "17. Contact",
          blocks: [
            { kind: "contact", email: "legal", label: "Legal and contractual enquiries" },
            { kind: "contact", email: "support", label: "Account and technical support" },
            { kind: "contact", email: "copyright", label: "Copyright and removal requests" },
          ],
        },
      ],
    },
  },
};
