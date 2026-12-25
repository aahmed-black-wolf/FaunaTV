import type { LegalDoc } from "@/lib/legal/types";

export const legalNotices: LegalDoc = {
  slug: "legal-notices",
  group: "rights",
  updated: "2026-08-07",
  related: ["terms", "copyright", "dmca", "trust-center"],
  content: {
    ar: {
      title: "البيانات القانونية",
      short: "البيانات القانونية",
      summary:
        "من ينشر فاونا تيفي، والقانون الحاكم والاختصاص القضائي، والعلامات التجارية، وكيفية توجيه الإشعارات الرسمية والطلبات من الجهات المختصة.",
      keywords: ["بيانات قانونية", "الناشر", "الاختصاص القضائي", "العلامات التجارية", "فاونا تيفي"],
      sections: [
        {
          id: "publisher",
          heading: "1. الناشر",
          blocks: [
            {
              kind: "definitions",
              items: [
                { term: "الخدمة", text: "فاونا تيفي — faunatv.com" },
                { term: "المشغّل", text: "{{operator}}" },
                { term: "طبيعة النشاط", text: "أرشيف رقمي وثائقي عن الحياة البرية، بمحتوى مجاني مموّل بالإعلانات واشتراكات مميزة." },
                { term: "التواصل الرسمي", text: "{{legal}}" },
              ],
            },
            {
              kind: "note",
              tone: "info",
              title: "لا يوجد كيان مسجَّل حتى الآن",
              text: "فاونا تيفي لا تُشغَّل حاليًا عبر شركة مسجّلة، ولذلك لا يُنشر هنا رقم سجل تجاري ولا عنوان مركز إدارة. ننشر هذه الحقيقة صراحةً بدل الإيحاء بكيان غير قائم. وعند التأسيس ستُحدَّث هذه الصفحة وكل وثيقة تشير إلى المشغّل.",
            },
          ],
        },
        {
          id: "hosting",
          heading: "2. الاستضافة والبنية التحتية",
          blocks: [
            {
              kind: "definitions",
              items: [
                { term: "الاستضافة وتوصيل المحتوى", text: "Vercel Inc." },
                { term: "قاعدة البيانات والمصادقة والتخزين", text: "Supabase" },
                { term: "شبكة الإعلانات", text: "Google AdSense" },
              ],
            },
            { kind: "p", text: "تفاصيل معالجة هؤلاء لبياناتك في [[privacy]]." },
          ],
        },
        {
          id: "governing-law",
          heading: "3. القانون الحاكم والاختصاص",
          blocks: [
            {
              kind: "p",
              text: "يخضع تشغيل هذه المنصة وكل الوثائق المنشورة عليها لقوانين {{country}}، وتختص {{courts}} بنظر أي نزاع — دون الإخلال بحقوق المستهلك الإلزامية في محل إقامته.",
            },
            {
              kind: "p",
              text: "الشروط التعاقدية الكاملة، بما فيها آلية التسوية الودّية السابقة على التقاضي، في [[terms]].",
            },
          ],
        },
        {
          id: "trademarks",
          heading: "4. العلامات",
          blocks: [
            {
              kind: "p",
              text: "«فاونا تيفي» و«FaunaTV» وشعار المنصة وهويتها البصرية علامات مملوكة لمشغّل المنصة. لا يجوز استخدامها دون إذن كتابي بما يوحي برعاية أو ارتباط أو تأييد.",
            },
            {
              kind: "p",
              text: "أسماء المنتجات والعلامات الأخرى الواردة على المنصة مملوكة لأصحابها، وتُذكر لغرض التعريف فقط.",
            },
          ],
        },
        {
          id: "notices",
          heading: "5. الإشعارات الرسمية",
          blocks: [
            {
              kind: "p",
              text: "تُوجَّه الإشعارات الرسمية والمراسلات القانونية إلى {{legal}}. ونعتبر الإشعار مستلمًا في يوم العمل التالي لإرساله. نردّ {{legalTime}}.",
            },
            {
              kind: "list",
              items: [
                "**انتهاك حقوق النشر:** {{copyright}} عبر المسار في [[dmca]].",
                "**إزالة محتوى لأسباب أخرى:** [[content-removal]].",
                "**البيانات الشخصية:** {{privacy}} وفق [[privacy]].",
                "**الثغرات الأمنية:** {{security}} وفق [[security]].",
              ],
            },
          ],
        },
        {
          id: "authorities",
          heading: "6. طلبات الجهات المختصة",
          blocks: [
            {
              kind: "p",
              text: "نستجيب للطلبات الرسمية المشروعة الصادرة عن جهة مختصة. نتحقق من صحة الطلب ومن اختصاص مُصدِره، ونقصر الاستجابة على أضيق نطاق يفي بالطلب.",
            },
            {
              kind: "p",
              text: "ونُخطر المستخدم المعني كلما كان ذلك ممكنًا قانونًا، ما لم يمنعنا أمر صريح أو يكن الإخطار خطرًا على شخص.",
            },
            { kind: "contact", email: "legal", label: "الإشعارات الرسمية وطلبات الجهات المختصة" },
          ],
        },
      ],
    },
    en: {
      title: "Legal Notices",
      short: "Legal Notices",
      summary:
        "Who publishes FaunaTV, the governing law and jurisdiction, trade marks, and how to serve formal notice or submit a request from a competent authority.",
      keywords: ["legal notices", "imprint", "publisher", "jurisdiction", "trademarks", "FaunaTV"],
      sections: [
        {
          id: "publisher",
          heading: "1. Publisher",
          blocks: [
            {
              kind: "definitions",
              items: [
                { term: "Service", text: "FaunaTV — faunatv.com" },
                { term: "Operator", text: "{{operator}}" },
                { term: "Nature of activity", text: "A digital documentary archive of wildlife, with free content funded by advertising and premium subscriptions." },
                { term: "Formal contact", text: "{{legal}}" },
              ],
            },
            {
              kind: "note",
              tone: "info",
              title: "No registered entity yet",
              text: "FaunaTV is not currently operated through a registered company, and so no commercial registration number or registered office is published here. We state that plainly rather than implying an entity that does not exist. On incorporation, this page and every document referring to the operator will be updated.",
            },
          ],
        },
        {
          id: "hosting",
          heading: "2. Hosting and infrastructure",
          blocks: [
            {
              kind: "definitions",
              items: [
                { term: "Hosting and content delivery", text: "Vercel Inc." },
                { term: "Database, authentication and storage", text: "Supabase" },
                { term: "Advertising network", text: "Google AdSense" },
              ],
            },
            { kind: "p", text: "How each of these processes your data is set out in [[privacy]]." },
          ],
        },
        {
          id: "governing-law",
          heading: "3. Governing law and jurisdiction",
          blocks: [
            {
              kind: "p",
              text: "The operation of this platform and every document published on it are governed by the laws of {{country}}, and {{courts}} have jurisdiction over any dispute — without prejudice to mandatory consumer rights in your place of residence.",
            },
            {
              kind: "p",
              text: "The full contractual terms, including the pre-litigation resolution step, are in [[terms]].",
            },
          ],
        },
        {
          id: "trademarks",
          heading: "4. Trade marks",
          blocks: [
            {
              kind: "p",
              text: "\"FaunaTV\", \"فاونا تيفي\", the platform logo and its visual identity are marks belonging to the platform's operator. They may not be used without written permission in any way suggesting sponsorship, affiliation or endorsement.",
            },
            {
              kind: "p",
              text: "Other product names and marks appearing on the platform belong to their respective owners and are referred to for identification only.",
            },
          ],
        },
        {
          id: "notices",
          heading: "5. Formal notices",
          blocks: [
            {
              kind: "p",
              text: "Formal notices and legal correspondence should be sent to {{legal}}. We treat a notice as received on the next business day after it is sent, and respond {{legalTime}}.",
            },
            {
              kind: "list",
              items: [
                "**Copyright infringement:** {{copyright}}, via the route in [[dmca]].",
                "**Removal for other reasons:** [[content-removal]].",
                "**Personal data:** {{privacy}}, under [[privacy]].",
                "**Security vulnerabilities:** {{security}}, under [[security]].",
              ],
            },
          ],
        },
        {
          id: "authorities",
          heading: "6. Requests from authorities",
          blocks: [
            {
              kind: "p",
              text: "We respond to lawful official requests from a competent authority. We verify the request's authenticity and the issuer's competence, and confine our response to the narrowest scope that satisfies it.",
            },
            {
              kind: "p",
              text: "We notify the affected user wherever legally possible, unless an explicit order prevents it or notification would put someone at risk.",
            },
            { kind: "contact", email: "legal", label: "Formal notices and requests from authorities" },
          ],
        },
      ],
    },
  },
};
