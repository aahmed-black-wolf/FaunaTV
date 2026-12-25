import type { LegalDoc } from "@/lib/legal/types";

export const contentRemoval: LegalDoc = {
  slug: "content-removal",
  group: "rights",
  updated: "2026-08-07",
  related: ["dmca", "copyright", "acceptable-use", "privacy"],
  content: {
    ar: {
      title: "سياسة إزالة المحتوى",
      short: "إزالة المحتوى",
      summary:
        "كيف تطلب إزالة محتوى لأسباب غير حقوق النشر — الخصوصية، التشهير، البيانات الشخصية، أو خطر على نوع مهدد — وكيف نوازن بين الطلب والمصلحة العامة في التوثيق.",
      keywords: ["إزالة محتوى", "الحق في النسيان", "التشهير", "الخصوصية", "فاونا تيفي"],
      sections: [
        {
          id: "scope",
          heading: "1. متى تستخدم هذا المسار",
          blocks: [
            {
              kind: "p",
              text: "هذا المسار لطلبات الإزالة التي **لا** تتعلق بحق المؤلف. إن كان طلبك يخص انتهاك حقوق نشر، فالمسار الصحيح هو [[dmca]] — وهو أسرع لأنه يذهب مباشرةً إلى الفريق المختص.",
            },
            {
              kind: "list",
              items: [
                "**الخصوصية:** ظهور بياناتك الشخصية (اسم، صورة، موقع، بيانات تواصل) دون أساس.",
                "**التشهير:** ادعاء واقعي غير صحيح يضرّ بسمعتك.",
                "**حقوق الصورة:** استخدام صورتك الشخصية دون إذن.",
                "**بيانات حساسة بيئيًا:** موقع أو معلومة قد تعرّض حيوانًا أو موقع تعشيش لخطر.",
                "**محتوى مخالف:** مادة تخالف [[acceptable-use]].",
                "**طلبات رسمية:** أوامر قضائية أو طلبات من جهة مختصة.",
              ],
            },
          ],
        },
        {
          id: "how",
          heading: "2. كيف تقدّم الطلب",
          blocks: [
            {
              kind: "p",
              text: "راسلنا على {{legal}} — أو {{privacy}} إن كان الطلب عن بياناتك الشخصية — متضمنًا:",
            },
            {
              kind: "list",
              ordered: true,
              items: [
                "الرابط المباشر للصفحة، والعبارة أو العنصر المحدد المطلوب إزالته.",
                "سبب الطلب، وأي فئة من الفئات أعلاه ينتمي إليه.",
                "صفتك: هل أنت الشخص المعني، أم تتصرف نيابةً عنه؟",
                "ما يدعم طلبك: حكم، أو مصدر يناقض ما نشرناه، أو إثبات هوية إن كان الطلب عن بياناتك.",
                "وسيلة تواصل نردّ عليها.",
              ],
            },
            {
              kind: "note",
              tone: "info",
              title: "لا نطلب هوية إلا عند اللزوم",
              text: "نطلب إثبات هوية فقط حين تكون الاستجابة نفسها قد تضرّك إن كان الطالب منتحلًا — كطلب إزالة بيانات شخصية. ونحذف الإثبات بعد إغلاق الطلب.",
            },
          ],
        },
        {
          id: "how-we-decide",
          heading: "3. كيف نقرّر",
          blocks: [
            {
              kind: "p",
              text: "نوازن بين حقك وبين المصلحة العامة في بقاء سجل توثيقي دقيق. المعايير التي نطبّقها:",
            },
            {
              kind: "list",
              items: [
                "هل المعلومة صحيحة وموثّقة؟ الخطأ الواقعي يُصحَّح أو يُزال دائمًا.",
                "هل تخصّ شخصية عامة في سياق دورها العام، أم فردًا خاصًا؟",
                "هل ما زالت ذات صلة، أم أن مرور الوقت أفقدها قيمتها التوثيقية؟",
                "هل هناك بديل أقل من الإزالة — تعديل جزئي، تعمية موقع، حذف اسم؟",
                "هل تتعلق بسلامة إنسان أو حيوان؟ هنا ترجّح كفة الإزالة الفورية.",
              ],
            },
            {
              kind: "p",
              text: "قد نختار التعديل بدل الحذف الكامل: إزالة اسم أو تعمية إحداثيات غالبًا ما تحلّ المشكلة دون محو سجل كامل.",
            },
          ],
        },
        {
          id: "timeline",
          heading: "4. المهل والنتيجة",
          blocks: [
            {
              kind: "list",
              items: [
                "**الإقرار بالاستلام:** {{legalTime}}.",
                "**القرار:** خلال 14 يوم عمل عادةً؛ وإن احتاج الأمر مراجعة قانونية أطول نُخبرك بالسبب والمدة المتوقعة.",
                "**الخطر الوشيك** على شخص أو على نوع مهدد: نتصرف خلال 24 ساعة ونراجع لاحقًا.",
                "**طلبات بياناتك الشخصية:** تخضع لمهلة [[privacy]] وهي {{privacyTime}}.",
              ],
            },
            {
              kind: "p",
              text: "نُبلغك بالنتيجة مسبّبة. وإن رفضنا، نوضّح السبب وسبيل الاعتراض. ويمكنك دائمًا اللجوء إلى الجهة القضائية المختصة.",
            },
          ],
        },
        {
          id: "abuse",
          heading: "5. إساءة استخدام هذا المسار",
          blocks: [
            {
              kind: "p",
              text: "طلبات الإزالة الكيدية — لإخفاء واقعة موثّقة أو لإسكات نقد مشروع — تُرفض. والتقديم المتكرر بسوء نية مخالفة لـ[[acceptable-use]] وقد يؤدي إلى إنهاء الحساب.",
            },
            { kind: "contact", email: "legal", label: "طلبات الإزالة غير المتعلقة بحقوق النشر" },
            { kind: "contact", email: "privacy", label: "إزالة بياناتك الشخصية" },
          ],
        },
      ],
    },
    en: {
      title: "Content Removal Policy",
      short: "Content Removal",
      summary:
        "How to request removal of content for reasons other than copyright — privacy, defamation, personal data, or risk to an endangered species — and how we weigh a request against the public interest in an accurate record.",
      keywords: ["content removal", "right to erasure", "defamation", "privacy", "FaunaTV"],
      sections: [
        {
          id: "scope",
          heading: "1. When to use this route",
          blocks: [
            {
              kind: "p",
              text: "This route is for removal requests that are **not** about copyright. If yours concerns copyright infringement, the correct route is [[dmca]] — and it is faster, because it goes straight to the team that handles it.",
            },
            {
              kind: "list",
              items: [
                "**Privacy:** your personal data (name, image, location, contact details) appearing without a basis.",
                "**Defamation:** an untrue factual assertion damaging your reputation.",
                "**Image rights:** use of your likeness without permission.",
                "**Environmentally sensitive data:** a location or detail that could put an animal or a nesting site at risk.",
                "**Violating content:** material breaching [[acceptable-use]].",
                "**Official requests:** court orders or requests from a competent authority.",
              ],
            },
          ],
        },
        {
          id: "how",
          heading: "2. How to submit a request",
          blocks: [
            {
              kind: "p",
              text: "Write to {{legal}} — or {{privacy}} if the request concerns your personal data — including:",
            },
            {
              kind: "list",
              ordered: true,
              items: [
                "The direct link to the page, and the specific passage or element to be removed.",
                "The reason, and which of the categories above it falls under.",
                "Your standing: are you the person concerned, or acting on their behalf?",
                "What supports the request: a judgment, a source contradicting what we published, or proof of identity where the request concerns your own data.",
                "A contact address for our reply.",
              ],
            },
            {
              kind: "note",
              tone: "info",
              title: "We ask for identity only when necessary",
              text: "We request proof of identity only where acting on the request could itself harm you if the requester were an impostor — such as removal of personal data. We delete the proof once the request is closed.",
            },
          ],
        },
        {
          id: "how-we-decide",
          heading: "3. How we decide",
          blocks: [
            {
              kind: "p",
              text: "We weigh your rights against the public interest in an accurate documentary record. The criteria we apply:",
            },
            {
              kind: "list",
              items: [
                "Is the information accurate and sourced? A factual error is always corrected or removed.",
                "Does it concern a public figure in their public role, or a private individual?",
                "Is it still relevant, or has the passage of time drained its documentary value?",
                "Is there a lesser remedy than removal — a partial edit, an obscured location, a deleted name?",
                "Does it bear on the safety of a person or an animal? That tips decisively toward immediate removal.",
              ],
            },
            {
              kind: "p",
              text: "We often choose editing over deletion: removing a name or blurring coordinates usually solves the problem without erasing an entire record.",
            },
          ],
        },
        {
          id: "timeline",
          heading: "4. Timescales and outcome",
          blocks: [
            {
              kind: "list",
              items: [
                "**Acknowledgement:** {{legalTime}}.",
                "**Decision:** usually within 14 working days; if it needs longer legal review we tell you why and how long.",
                "**Imminent risk** to a person or an endangered species: we act within 24 hours and review afterwards.",
                "**Requests about your personal data:** governed by the [[privacy]] timescale, {{privacyTime}}.",
              ],
            },
            {
              kind: "p",
              text: "We give you a reasoned outcome. If we decline, we explain why and how to challenge it. You can always take the matter to the competent court.",
            },
          ],
        },
        {
          id: "abuse",
          heading: "5. Abuse of this route",
          blocks: [
            {
              kind: "p",
              text: "Vexatious removal requests — to bury a documented fact or silence legitimate criticism — are refused. Repeated bad-faith filing breaches [[acceptable-use]] and may lead to account termination.",
            },
            { kind: "contact", email: "legal", label: "Non-copyright removal requests" },
            { kind: "contact", email: "privacy", label: "Removal of your personal data" },
          ],
        },
      ],
    },
  },
};
