import type { LegalDoc } from "@/lib/legal/types";

export const disclaimer: LegalDoc = {
  slug: "disclaimer",
  group: "transparency",
  updated: "2026-08-07",
  related: ["editorial-policy", "terms", "advertising-policy", "ai-policy"],
  content: {
    ar: {
      title: "إخلاء المسؤولية",
      short: "إخلاء المسؤولية",
      summary:
        "حدود ما تقدّمه فاونا تيفي: المحتوى توثيقي وسردي وليس استشارة مهنية، ولا إرشادًا للسلامة قرب الحياة البرية — وموقفنا من دقة المصادر والروابط الخارجية والإعلانات.",
      keywords: ["إخلاء مسؤولية", "دقة المعلومات", "سلامة الحياة البرية", "فاونا تيفي"],
      sections: [
        {
          id: "nature",
          heading: "1. طبيعة المحتوى",
          blocks: [
            {
              kind: "p",
              text: "فاونا تيفي أرشيف توثيقي وسردي. غرضه التثقيف ونقل قصص حقيقية عن الحياة البرية بأسلوب سينمائي، لا تقديم استشارة من أي نوع.",
            },
            {
              kind: "p",
              text: "لا يشكّل أي شيء هنا استشارة بيطرية أو بيئية أو قانونية أو مالية أو سياحية، ولا بديلًا عن رأي مختص. القرارات التي تبنيها على ما تقرؤه هنا مسؤوليتك وحدك.",
            },
          ],
        },
        {
          id: "wildlife-safety",
          heading: "2. السلامة قرب الحياة البرية",
          blocks: [
            {
              kind: "note",
              tone: "warning",
              title: "هذه حيوانات برية، لا شخصيات",
              text: "نروي قصص حيوانات بأسمائها لأن ذلك يجعل التاريخ الطبيعي مفهومًا وحيًّا. لكن أسدًا له اسم يظل أسدًا. لا شيء في هذا الأرشيف إرشادٌ للاقتراب من حيوان بري أو إطعامه أو التعامل معه.",
            },
            {
              kind: "list",
              items: [
                "لا تستدلّ من سلوك موثّق في مقطع على ما سيفعله حيوان أمامك.",
                "اتبع دائمًا تعليمات حرّاس المحميات والمرشدين المحليين والسلطات المختصة.",
                "المسافات والسلوكيات التي تظهر في التصوير الوثائقي تُنفَّذ بمعدات متخصصة وتصاريح وخبرة ميدانية طويلة.",
                "لا نتحمّل أي مسؤولية عن إصابة أو ضرر ناتج عن سلوك اتُّخذ استنادًا إلى محتوى المنصة.",
              ],
            },
          ],
        },
        {
          id: "accuracy",
          heading: "3. الدقة وحدودها",
          blocks: [
            {
              kind: "p",
              text: "نتحرّى الدقة وفق [[editorial-policy]]، لكن التاريخ الطبيعي مجال تتفاوت فيه المصادر: التواريخ تُقدَّر، والهويات تُرجَّح، والروايات الميدانية تختلف.",
            },
            {
              kind: "p",
              text: "نميّز في الصفحة نفسها بين ما هو موثّق وما هو ترجيح. ومع ذلك قد يحتوي المحتوى على أخطاء أو يصبح متجاوزًا ببحث أحدث. لا نقدّم أي ضمان بشأن اكتمال المعلومات أو دقتها أو حداثتها.",
            },
            {
              kind: "p",
              text: "وجدت خطأ؟ راسلنا على {{support}} — نصحّح ونوثّق التصحيح.",
            },
          ],
        },
        {
          id: "third-party",
          heading: "4. الروابط والمحتوى الخارجي",
          blocks: [
            {
              kind: "p",
              text: "تحتوي المنصة على روابط لمواقع خارجية ومشغّلات فيديو مضمّنة. لا نتحكم في تلك المواقع ولا نراجع محتواها باستمرار، ولا يشكّل الربط بها تأييدًا لها.",
            },
          ],
        },
        {
          id: "advertising",
          heading: "5. الإعلانات",
          blocks: [
            {
              kind: "p",
              text: "المحتوى المجاني مموّل بالإعلانات، وتُختار الإعلانات آليًا من شبكات خارجية. ظهور إعلان لا يعني تأييدنا للمعلن أو لمنتجه، ولسنا طرفًا في أي معاملة تجريها معه. التفاصيل في [[advertising-policy]].",
            },
          ],
        },
        {
          id: "liability",
          heading: "6. حدود المسؤولية",
          blocks: [
            {
              kind: "p",
              text: "يُقرأ إخلاء المسؤولية هذا مع بندي إخلاء الضمانات وحدود المسؤولية في [[terms]]، وهما يحكمان مدى مسؤوليتنا في كل الأحوال.",
            },
          ],
        },
      ],
    },
    en: {
      title: "Disclaimer",
      short: "Disclaimer",
      summary:
        "The limits of what FaunaTV provides: the content is documentary and narrative, not professional advice and not safety guidance for being near wildlife — plus our position on source accuracy, external links and advertising.",
      keywords: ["disclaimer", "accuracy", "wildlife safety", "no advice", "FaunaTV"],
      sections: [
        {
          id: "nature",
          heading: "1. The nature of the content",
          blocks: [
            {
              kind: "p",
              text: "FaunaTV is a documentary and narrative archive. Its purpose is to educate and to tell true wildlife stories cinematically — not to provide advice of any kind.",
            },
            {
              kind: "p",
              text: "Nothing here constitutes veterinary, environmental, legal, financial or travel advice, or a substitute for a qualified opinion. Decisions you base on what you read here are yours alone.",
            },
          ],
        },
        {
          id: "wildlife-safety",
          heading: "2. Safety around wildlife",
          blocks: [
            {
              kind: "note",
              tone: "warning",
              title: "These are wild animals, not characters",
              text: "We tell the stories of animals by name because it makes natural history legible and alive. But a lion with a name is still a lion. Nothing in this archive is guidance for approaching, feeding or handling a wild animal.",
            },
            {
              kind: "list",
              items: [
                "Do not infer from behaviour documented in a clip what an animal in front of you will do.",
                "Always follow the instructions of rangers, local guides and the competent authorities.",
                "The distances and behaviours seen in documentary filming are achieved with specialist equipment, permits and long field experience.",
                "We accept no liability for injury or harm resulting from action taken on the basis of platform content.",
              ],
            },
          ],
        },
        {
          id: "accuracy",
          heading: "3. Accuracy and its limits",
          blocks: [
            {
              kind: "p",
              text: "We pursue accuracy under [[editorial-policy]], but natural history is a field where sources diverge: dates are estimated, identities are inferred, and field accounts disagree.",
            },
            {
              kind: "p",
              text: "We mark on the page itself what is documented and what is inference. Even so, content may contain errors or be superseded by newer research. We give no warranty as to completeness, accuracy or currency.",
            },
            {
              kind: "p",
              text: "Found an error? Write to {{support}} — we correct it and record the correction.",
            },
          ],
        },
        {
          id: "third-party",
          heading: "4. External links and content",
          blocks: [
            {
              kind: "p",
              text: "The platform contains links to external sites and embedded video players. We do not control those sites, do not continuously review their content, and linking to them is not an endorsement.",
            },
          ],
        },
        {
          id: "advertising",
          heading: "5. Advertising",
          blocks: [
            {
              kind: "p",
              text: "Free content is funded by advertising, and ads are selected automatically by external networks. An advertisement appearing is not an endorsement of the advertiser or its product, and we are not a party to any transaction you enter into with them. Detail in [[advertising-policy]].",
            },
          ],
        },
        {
          id: "liability",
          heading: "6. Limitation of liability",
          blocks: [
            {
              kind: "p",
              text: "This disclaimer is read together with the disclaimer of warranties and limitation of liability clauses in [[terms]], which govern the extent of our liability in all cases.",
            },
          ],
        },
      ],
    },
  },
};
