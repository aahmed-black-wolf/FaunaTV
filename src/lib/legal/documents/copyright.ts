import type { LegalDoc } from "@/lib/legal/types";

export const copyright: LegalDoc = {
  slug: "copyright",
  group: "rights",
  updated: "2026-08-12",
  related: ["dmca", "content-removal", "terms-of-use", "editorial-policy"],
  content: {
    ar: {
      title: "سياسة حقوق النشر",
      short: "حقوق النشر",
      summary:
        "من يملك المحتوى على فاونا تيفي، وما يحق لك فعله به دون إذن، وكيف تطلب ترخيصًا — وكيف نتعامل مع الأفلام المعروضة من منصات وأطراف ثالثة والمواد المرخّصة من مصوّرين وباحثين.",
      keywords: [
        "حقوق النشر",
        "الملكية الفكرية",
        "ترخيص المحتوى",
        "الاقتباس",
        "فيديو من طرف ثالث",
        "الملكية العامة",
        "فاونا تيفي",
      ],
      sections: [
        {
          id: "ownership",
          heading: "1. الملكية",
          blocks: [
            {
              kind: "p",
              text: "النصوص السردية والخطوط الزمنية وبطاقات الأساطير والتصميم والشعار والبرمجيات على المنصة من إنتاج {{operator}} أو مرخّصة لها، ومحمية بموجب قوانين حق المؤلف والحقوق المجاورة في {{country}} والاتفاقيات الدولية ذات الصلة.",
            },
            {
              kind: "p",
              text: "بعض المواد — لقطات وثائقية، صور فوتوغرافية، بيانات ميدانية — مملوكة لأطراف ثالثة ومستخدمة بترخيص أو ضمن حدود الاستخدام العادل/المشروع. حقوق أصحابها محفوظة لهم وحدهم، ولا يمنحك وجودها هنا أي حق فيها.",
            },
          ],
        },
        {
          id: "what-you-may-do",
          heading: "2. ما يحق لك فعله دون إذن",
          blocks: [
            {
              kind: "list",
              items: [
                "**المشاهدة والقراءة** على أجهزتك الشخصية بلا حدود.",
                "**مشاركة الروابط** إلى أي صفحة، على أي منصة.",
                "**الاقتباس المحدود** — فقرة أو فقرتان — في مقال أو بحث أو منشور، بشرط نسبة الاقتباس إلى «فاونا تيفي» مع رابط الصفحة الأصلية.",
                "**الاستخدام التعليمي غير التجاري** داخل صف دراسي، مع ذكر المصدر.",
                "**الطباعة لنفسك** لغرض القراءة الشخصية.",
              ],
            },
          ],
        },
        {
          id: "what-you-may-not-do",
          heading: "3. ما يحتاج إذنًا كتابيًا",
          blocks: [
            {
              kind: "list",
              items: [
                "إعادة نشر مقال أو قصة أسطورة كاملة أو جزءًا جوهريًا منها في أي وسيط.",
                "استخدام أي مادة في منتج تجاري أو مموّل بالإعلان أو خلف جدار دفع.",
                "تحميل أفلامنا أو إعادة رفعها إلى منصة أخرى.",
                "إنشاء عمل مشتق — ترجمة كاملة، إعادة سرد، نسخة صوتية — من محتوانا.",
                "استخراج المحتوى آليًا لبناء قاعدة بيانات أو أرشيف موازٍ.",
                "استخدام المحتوى لتدريب نماذج ذكاء اصطناعي — راجع [[ai-policy]].",
                "استخدام اسم «فاونا تيفي» أو شعارها بما يوحي برعاية أو ارتباط.",
              ],
            },
            {
              kind: "note",
              tone: "warning",
              title: "إزالة إشارات الحقوق",
              text: "إزالة أو تعديل أي إشارة إلى حق المؤلف أو علامة مائية أو بيانات نسبة العمل محظورة في كل الأحوال، حتى ضمن استخدام مسموح به.",
            },
          ],
        },
        {
          id: "licensing",
          heading: "4. طلب ترخيص",
          blocks: [
            {
              kind: "p",
              text: "نرحّب بطلبات الاستخدام من الصحفيين والباحثين والمعلّمين والمؤسسات. راسلنا على {{copyright}} وحدّد: المادة المطلوبة برابطها، والغرض، والوسيط، ومدة الاستخدام، والجهة المستخدِمة. نردّ {{legalTime}}.",
            },
            {
              kind: "p",
              text: "الاستخدامات التعليمية وغير الربحية تُمنح عادةً بلا مقابل. لا يمكننا الترخيص من الباطن لمواد لا نملكها — في تلك الحالة نوجّهك إلى صاحب الحق الأصلي متى استطعنا.",
            },
            { kind: "contact", email: "copyright", label: "طلبات الترخيص والإذن" },
          ],
        },
        {
          id: "third-party-rights",
          heading: "5. حقوق المصوّرين والباحثين",
          blocks: [
            {
              kind: "p",
              text: "معظم ما يُرى على هذه المنصة موجود لأن أحدهم وقف في الميدان وصوّره أو رصده وسجّله. نلتزم بـ:",
            },
            {
              kind: "list",
              items: [
                "نسبة كل مادة إلى مصدرها حيثما كان المصدر معلومًا.",
                "التحقق من أساس الاستخدام قبل النشر — ترخيص، أو إذن، أو أساس قانوني واضح.",
                "الاستجابة السريعة لأي صاحب حق يطلب تصحيح النسبة أو الإزالة.",
                "عدم ادّعاء ملكية عمل ليس لنا.",
              ],
            },
            {
              kind: "p",
              text: "إن كنت صاحب حق ووجدت عملك هنا دون نسبة صحيحة أو دون إذن، راسلنا على {{copyright}} — ويمكنك استخدام المسار الرسمي في [[dmca]].",
            },
          ],
        },
        {
          id: "third-party-video",
          heading: "6. الأفلام والفيديوهات المعروضة من مصادر خارجية",
          blocks: [
            {
              kind: "p",
              text: "ليست كل الأفلام المعروضة على فاونا تيفي من إنتاجنا. جزء من الأرشيف الوثائقي يُعرض من منصات وأطراف ثالثة — يوتيوب، فيميو، ديلي موشن، أرشيف الإنترنت، وغيرها — أو من ملفات نستضيفها بموجب ترخيص. نوضّح ذلك هنا صراحةً لأن المشاهد يستحق أن يعرف ما الذي يشاهده ومن أين أتى.",
            },
            {
              kind: "definitions",
              items: [
                {
                  term: "العرض المضمّن (Embedding)",
                  text: "كثير من الأفلام تُعرض داخل مشغّل المنصة الأصلية نفسها. الملف لا يُنسخ ولا يُستضاف عندنا، بل يُشغَّل من خوادم تلك المنصة، ويظل خاضعًا لشروط خدمتها وسياسة خصوصيتها إلى جانب سياساتنا. إن حذف صاحب الفيلم مقطعه من المنصة الأصلية، يختفي من هنا تلقائيًا.",
                },
                {
                  term: "المواد المرخّصة",
                  text: "مواد حصلنا على ترخيص تجاري لعرضها، أو إذن كتابي من صاحب الحق. نحتفظ لكل عمل بسجل داخلي يبيّن أساس الحق الذي نُشر بموجبه.",
                },
                {
                  term: "الملكية العامة",
                  text: "أعمال سقطت عنها الحماية أو تنازل أصحابها عنها للعامة. نعرضها مع ذكر مصدرها حيثما كان معلومًا.",
                },
                {
                  term: "المشاع الإبداعي",
                  text: "أعمال منشورة برخص Creative Commons، تُعرض ضمن شروط الرخصة نفسها — بما فيها شرط النسبة إلى صاحبها.",
                },
              ],
            },
            {
              kind: "p",
              text: "**لا ندّعي ملكية أي من هذه المواد.** حقوق كل فيلم تبقى لصاحبها وحده، ووجوده على هذه المنصة لا يمنحك أي حق فيه: قواعد القسم 3 أعلاه تسري عليه كما تسري على محتوانا، بل أشد — فتحميل فيلم مضمّن أو إعادة رفعه في مكان آخر يمسّ حق طرف ثالث لا نملك التنازل عنه نيابةً عنه.",
            },
            {
              kind: "note",
              tone: "info",
              title: "إن كنت صاحب فيلم معروض هنا",
              text: "راسلنا على {{copyright}} وسنزيله أو نصحّح نسبته فورًا، بلا اشتراط إجراء رسمي. المسار الرسمي في [[dmca]] متاح دائمًا إن فضّلته. وإن كان الفيلم معروضًا عبر تضمين من منصة أخرى، فإزالته من تلك المنصة تزيله من هنا أيضًا.",
            },
          ],
        },
        {
          id: "your-content",
          heading: "7. المحتوى الذي ترسله أنت",
          blocks: [
            {
              kind: "p",
              text: "تحتفظ بملكية ما ترسله، وتمنحنا ترخيص استضافة وعرض محدودًا على النحو المبيّن في [[terms]]. لا ترسل مادة لا تملك حقوقها.",
            },
          ],
        },
        {
          id: "enforcement",
          heading: "8. الانتهاك",
          blocks: [
            {
              kind: "p",
              text: "نتابع الاستخدام غير المصرّح به لمحتوانا. وقد نلجأ إلى إشعار إزالة لدى المضيف أو محرك البحث، أو إلى الإجراءات القانونية. وننهي حسابات المخالفين المتكررين وفق [[dmca]].",
            },
          ],
        },
      ],
    },
    en: {
      title: "Copyright Policy",
      short: "Copyright",
      summary:
        "Who owns the content on FaunaTV, what you may do with it without asking, how to request a licence — and how we handle films shown from third-party platforms and material licensed from photographers and researchers.",
      keywords: [
        "copyright",
        "intellectual property",
        "content licensing",
        "attribution",
        "third-party video",
        "public domain",
        "FaunaTV",
      ],
      sections: [
        {
          id: "ownership",
          heading: "1. Ownership",
          blocks: [
            {
              kind: "p",
              text: "The narrative text, timelines, legend records, design, logo and software on the platform are produced by or licensed to {{operator}}, and are protected by copyright and neighbouring-rights law in {{country}} and by the relevant international conventions.",
            },
            {
              kind: "p",
              text: "Some material — documentary footage, photographs, field data — is owned by third parties and used under licence or within the limits of fair and lawful use. Those rights remain entirely with their owners, and their presence here grants you nothing in them.",
            },
          ],
        },
        {
          id: "what-you-may-do",
          heading: "2. What you may do without asking",
          blocks: [
            {
              kind: "list",
              items: [
                "**View and read** on your personal devices, without limit.",
                "**Share links** to any page, on any platform.",
                "**Quote briefly** — a paragraph or two — in an article, paper or post, attributed to \"FaunaTV\" with a link to the original page.",
                "**Non-commercial educational use** in a classroom, with the source cited.",
                "**Print for yourself** for personal reading.",
              ],
            },
          ],
        },
        {
          id: "what-you-may-not-do",
          heading: "3. What requires written permission",
          blocks: [
            {
              kind: "list",
              items: [
                "Republishing an article or a complete legend story, or a substantial part of one, in any medium.",
                "Using any material in a commercial, ad-funded or paywalled product.",
                "Downloading our films or re-uploading them to another platform.",
                "Creating a derivative work — a full translation, a retelling, an audio version — from our content.",
                "Extracting content programmatically to build a database or a parallel archive.",
                "Using the content to train artificial-intelligence models — see [[ai-policy]].",
                "Using the FaunaTV name or logo in a way that implies sponsorship or affiliation.",
              ],
            },
            {
              kind: "note",
              tone: "warning",
              title: "Removing rights notices",
              text: "Removing or altering any copyright notice, watermark or attribution data is prohibited in every case, including within an otherwise permitted use.",
            },
          ],
        },
        {
          id: "licensing",
          heading: "4. Requesting a licence",
          blocks: [
            {
              kind: "p",
              text: "We welcome requests from journalists, researchers, educators and institutions. Write to {{copyright}} specifying: the material and its link, the purpose, the medium, the duration, and who will be using it. We respond {{legalTime}}.",
            },
            {
              kind: "p",
              text: "Educational and non-profit uses are usually granted at no charge. We cannot sub-license material we do not own — in that case we point you to the original rights holder wherever we can.",
            },
            { kind: "contact", email: "copyright", label: "Licensing and permission requests" },
          ],
        },
        {
          id: "third-party-rights",
          heading: "5. Photographers' and researchers' rights",
          blocks: [
            {
              kind: "p",
              text: "Most of what you see on this platform exists because someone stood in the field and filmed it, or watched and recorded it. We commit to:",
            },
            {
              kind: "list",
              items: [
                "Attributing every item to its source wherever the source is known.",
                "Verifying the basis for use before publishing — a licence, a permission, or a clear legal basis.",
                "Responding promptly to any rights holder asking for corrected attribution or removal.",
                "Never claiming ownership of work that is not ours.",
              ],
            },
            {
              kind: "p",
              text: "If you are a rights holder and find your work here without correct attribution or permission, write to {{copyright}} — or use the formal route in [[dmca]].",
            },
          ],
        },
        {
          id: "third-party-video",
          heading: "6. Films and videos shown from third-party sources",
          blocks: [
            {
              kind: "p",
              text: "Not every film on FaunaTV is ours. Part of the documentary archive is shown from third-party platforms — YouTube, Vimeo, Dailymotion, the Internet Archive and others — or from files we host under licence. We say so plainly here because a viewer is entitled to know what they are watching and where it came from.",
            },
            {
              kind: "definitions",
              items: [
                {
                  term: "Embedded playback",
                  text: "Many films play inside the originating platform's own player. The file is neither copied nor hosted by us; it streams from that platform's servers and remains subject to that platform's terms of service and privacy policy alongside ours. If the owner deletes the film there, it disappears from here automatically.",
                },
                {
                  term: "Licensed material",
                  text: "Material we hold a commercial licence to show, or written permission from the rights holder. We keep an internal per-film record of the basis each work was published under.",
                },
                {
                  term: "Public domain",
                  text: "Works whose protection has expired or been waived. We show them with their source credited wherever the source is known.",
                },
                {
                  term: "Creative Commons",
                  text: "Works published under a Creative Commons licence, shown within that licence's own terms — including its attribution requirement.",
                },
              ],
            },
            {
              kind: "p",
              text: "**We claim ownership of none of it.** Each film's rights remain entirely with its owner, and its presence on this platform grants you nothing in it: the rules in section 3 above apply to it as they do to our own work, and more strictly — downloading an embedded film or re-uploading it elsewhere infringes a third party's right, which is not ours to waive on their behalf.",
            },
            {
              kind: "note",
              tone: "info",
              title: "If a film shown here is yours",
              text: "Write to {{copyright}} and we will remove it or correct its attribution immediately, with no formal procedure required. The formal route in [[dmca]] remains available if you prefer it. And where a film is shown by embedding from another platform, removing it there removes it from here too.",
            },
          ],
        },
        {
          id: "your-content",
          heading: "7. Content you submit",
          blocks: [
            {
              kind: "p",
              text: "You keep ownership of what you submit, and grant us the limited hosting and display licence set out in [[terms]]. Do not submit material you do not hold the rights to.",
            },
          ],
        },
        {
          id: "enforcement",
          heading: "8. Infringement",
          blocks: [
            {
              kind: "p",
              text: "We monitor unauthorised use of our content and may issue takedown notices to hosts or search engines, or pursue legal remedies. Repeat infringers' accounts are terminated in line with [[dmca]].",
            },
          ],
        },
      ],
    },
  },
};
