import type { LegalDoc } from "@/lib/legal/types";

export const dmca: LegalDoc = {
  slug: "dmca",
  group: "rights",
  updated: "2026-08-12",
  related: ["copyright", "content-removal", "terms", "legal-notices"],
  content: {
    ar: {
      title: "سياسة DMCA",
      short: "سياسة DMCA",
      summary:
        "كيف تُبلّغ عن مادة تنتهك حقوق نشرك على فاونا تيفي، وما يجب أن يتضمنه الإشعار، وكيف يُقدَّم الإشعار المضاد — وماذا يحدث للمخالفين المتكررين.",
      keywords: ["DMCA", "إشعار إزالة", "انتهاك حقوق النشر", "إشعار مضاد", "فاونا تيفي"],
      sections: [
        {
          id: "basis",
          heading: "1. لماذا نتبع هذا الإجراء",
          blocks: [
            {
              kind: "p",
              text: "قانون الألفية الرقمية لحقوق المؤلف (DMCA) قانون أمريكي، ولا يحكم هذه المنصة الخاضعة لقوانين {{country}}. ورغم ذلك نتبنّى إجراءه طوعًا لسببين: هو الإجراء الذي يعرفه أصحاب الحقوق ومحركات البحث والمضيفون حول العالم، ومزوّدو بنيتنا التحتية يعملون بموجبه.",
            },
            {
              kind: "note",
              tone: "info",
              title: "بلا شكليات مفرطة",
              text: "لسنا بحاجة إلى نموذج بعينه. إن كنت صاحب حق وأرسلت إلينا ما يكفي لتحديد العمل والمادة المخالفة، سنتعامل مع رسالتك بجدية حتى لو لم تستوفِ كل بند شكلي أدناه.",
            },
          ],
        },
        {
          id: "notice",
          heading: "2. تقديم إشعار انتهاك",
          blocks: [
            {
              kind: "p",
              text: "أرسل إشعارك إلى {{copyright}} متضمنًا العناصر التالية. الإشعار الناقص يبطئ المعالجة ولا يُرفض تلقائيًا.",
            },
            {
              kind: "list",
              ordered: true,
              items: [
                "**تعريف العمل المحمي** الذي تدّعي انتهاكه — رابطه إن كان منشورًا، أو وصف كافٍ لتحديده.",
                "**تعريف المادة المخالفة** على منصتنا برابطها المباشر، بدقة تكفي للعثور عليها.",
                "**بيانات التواصل بك:** الاسم الكامل، البريد الإلكتروني، والعنوان البريدي ورقم الهاتف إن أمكن.",
                "**إقرار بحسن النية** بأن الاستخدام المُبلَّغ عنه غير مصرّح به من صاحب الحق أو وكيله أو القانون.",
                "**إقرار بصحة المعلومات** الواردة في الإشعار، وبأنك صاحب الحق أو مخوّل بالتصرف نيابةً عنه.",
                "**توقيعك** الإلكتروني أو الخطي.",
              ],
            },
            {
              kind: "note",
              tone: "warning",
              title: "الإشعارات الكاذبة",
              text: "من يقدّم بعلمه بيانًا جوهريًا غير صحيح — بأن مادة مخالفة وهي ليست كذلك — يتحمّل المسؤولية عن الأضرار التي تلحق بالمالك المتضرر وبنا، بما فيها الأتعاب القانونية. المسار الصحيح للنزاعات غير المتعلقة بحق المؤلف هو [[content-removal]].",
            },
          ],
        },
        {
          id: "agent",
          heading: "3. جهة الاتصال المخوّلة",
          blocks: [
            {
              kind: "p",
              text: "تُستقبل الإشعارات على {{copyright}}، وهو صندوق البريد المخصّص لهذا الغرض والذي يراجعه المسؤول عن حقوق النشر لدى {{operator}}.",
            },
            {
              kind: "p",
              text: "لم يُسجَّل حتى الآن وكيل مُعيَّن لدى مكتب حقوق المؤلف الأمريكي، لأن المنصة ليست كيانًا مسجّلًا في الولايات المتحدة ولا تدّعي حماية الملاذ الآمن بموجب المادة 512. هذا العنوان هو القناة الرسمية الوحيدة، ونتعامل معه بالجدية نفسها.",
            },
            { kind: "contact", email: "copyright", label: "إشعارات الانتهاك والإشعارات المضادة" },
          ],
        },
        {
          id: "process",
          heading: "4. ما يحدث بعد الإشعار",
          blocks: [
            {
              kind: "list",
              ordered: true,
              items: [
                "**الاستلام:** نؤكد وصول إشعارك {{legalTime}}.",
                "**المراجعة:** نتحقق من اكتمال الإشعار ومن أن المادة موجودة فعلًا لدينا.",
                "**الإجراء:** إن بدا الادعاء وجيهًا ظاهريًا، نُزيل المادة أو نُعطّل الوصول إليها بسرعة.",
                "**الإخطار:** نُخطر من نشر المادة بالإزالة وبنسخة من إشعارك، ونُعلمه بحقه في الإشعار المضاد.",
                "**التوثيق:** نحتفظ بسجل للإشعار والإجراء لأغراض سياسة المخالفين المتكررين.",
              ],
            },
            {
              kind: "p",
              text: "قد نحجب بيانات التواصل الشخصية من النسخة التي نُشاركها، لكن جوهر الادعاء يُشارَك كاملًا — لا يمكن لأحد الردّ على اتهام لا يعرف مضمونه.",
            },
            {
              kind: "note",
              tone: "info",
              title: "المواد المعروضة من منصات أخرى",
              text: "جزء من الأفلام على المنصة يُعرض مضمّنًا من منصات ثالثة كيوتيوب وفيميو وغيرهما، ولا يُستضاف على خوادمنا (راجع القسم الخاص بذلك في [[copyright]]). ما نملك فعله في هذه الحالة هو إزالة العرض من صفحاتنا فورًا — وهذا ما نفعله — لكن الملف نفسه يبقى على المنصة المستضيفة، وإزالته نهائيًا تتطلب إشعارًا موجّهًا إليها. سنخبرك في ردّنا بأي الحالتين هي، ونوجّهك إلى الجهة الصحيحة متى عرفناها.",
            },
          ],
        },
        {
          id: "counter-notice",
          heading: "5. الإشعار المضاد",
          blocks: [
            {
              kind: "p",
              text: "إن أُزيلت مادتك وكنت ترى أن الإزالة وقعت بالخطأ — لأنك تملك الحق، أو لديك ترخيص، أو الاستخدام مشروع — يمكنك تقديم إشعار مضاد إلى {{copyright}} يتضمن:",
            },
            {
              kind: "list",
              ordered: true,
              items: [
                "تحديد المادة التي أُزيلت وموقعها قبل الإزالة.",
                "إقرارًا تحت طائلة المسؤولية بأنك تعتقد بحسن نية أن الإزالة نتجت عن خطأ أو عن تعريف غير صحيح للمادة.",
                "اسمك وعنوانك وبريدك ورقم هاتفك.",
                "توقيعك.",
              ],
            },
            {
              kind: "p",
              text: "عند استلام إشعار مضاد مكتمل، نُحيله إلى مُقدِّم الإشعار الأصلي. وإن لم يُبلّغنا خلال 10 أيام عمل باتخاذ إجراء قضائي، يجوز لنا إعادة المادة.",
            },
          ],
        },
        {
          id: "repeat-infringers",
          heading: "6. المخالفون المتكررون",
          blocks: [
            {
              kind: "p",
              text: "نُنهي حسابات من يتكرر منهم الانتهاك. عمليًا: إشعاران صحيحان غير معترَض عليهما يؤديان إلى تحذير رسمي، والثالث إلى إنهاء دائم للحساب ومنع إعادة التسجيل.",
            },
            {
              kind: "p",
              text: "الإشعارات التي سُحبت، أو التي نجح إشعار مضاد في دحضها، لا تُحتسب.",
            },
          ],
        },
      ],
    },
    en: {
      title: "DMCA Policy",
      short: "DMCA Policy",
      summary:
        "How to report material infringing your copyright on FaunaTV, what a notice must contain, how to file a counter-notice — and what happens to repeat infringers.",
      keywords: ["DMCA", "takedown notice", "copyright infringement", "counter-notice", "FaunaTV"],
      sections: [
        {
          id: "basis",
          heading: "1. Why we follow this procedure",
          blocks: [
            {
              kind: "p",
              text: "The Digital Millennium Copyright Act is United States law and does not govern this platform, which is subject to the laws of {{country}}. We nonetheless adopt its procedure voluntarily, for two reasons: it is the process rights holders, search engines and hosts around the world already know, and our infrastructure providers operate under it.",
            },
            {
              kind: "note",
              tone: "info",
              title: "No excessive formality",
              text: "We do not require a particular form. If you are a rights holder and send us enough to identify the work and the infringing material, we will take your message seriously even if it does not tick every formal box below.",
            },
          ],
        },
        {
          id: "notice",
          heading: "2. Filing an infringement notice",
          blocks: [
            {
              kind: "p",
              text: "Send your notice to {{copyright}} including the following. An incomplete notice slows processing; it is not automatically rejected.",
            },
            {
              kind: "list",
              ordered: true,
              items: [
                "**Identification of the protected work** you say is infringed — its link if published, or a description sufficient to identify it.",
                "**Identification of the infringing material** on our platform by direct link, precisely enough for us to find it.",
                "**Your contact details:** full name, email address, and postal address and telephone number where possible.",
                "**A good-faith statement** that the reported use is not authorised by the rights holder, its agent, or the law.",
                "**A statement that the information is accurate**, and that you are the rights holder or authorised to act for them.",
                "**Your signature**, electronic or handwritten.",
              ],
            },
            {
              kind: "note",
              tone: "warning",
              title: "False notices",
              text: "Anyone who knowingly makes a material misrepresentation — that material is infringing when it is not — is liable for the damages suffered by the wronged owner and by us, including legal costs. The correct route for non-copyright disputes is [[content-removal]].",
            },
          ],
        },
        {
          id: "agent",
          heading: "3. Designated contact",
          blocks: [
            {
              kind: "p",
              text: "Notices are received at {{copyright}}, the mailbox dedicated to this purpose and monitored by the person responsible for copyright at {{operator}}.",
            },
            {
              kind: "p",
              text: "No agent has been registered with the United States Copyright Office, because the platform is not a US-registered entity and does not claim safe-harbour protection under section 512. This address is the sole formal channel, and we treat it with the same seriousness.",
            },
            { kind: "contact", email: "copyright", label: "Infringement notices and counter-notices" },
          ],
        },
        {
          id: "process",
          heading: "4. What happens after a notice",
          blocks: [
            {
              kind: "list",
              ordered: true,
              items: [
                "**Receipt:** we acknowledge your notice {{legalTime}}.",
                "**Review:** we check the notice is complete and that the material is in fact ours to act on.",
                "**Action:** where the claim appears well-founded on its face, we promptly remove the material or disable access to it.",
                "**Notification:** we tell whoever posted the material about the removal, with a copy of your notice, and inform them of their right to counter-notify.",
                "**Record:** we log the notice and the action taken, for the repeat-infringer policy.",
              ],
            },
            {
              kind: "p",
              text: "We may redact personal contact details from the copy we share, but the substance of the claim is shared in full — nobody can answer an accusation whose contents they have not seen.",
            },
            {
              kind: "note",
              tone: "info",
              title: "Material shown from other platforms",
              text: "Part of the film archive is embedded from third-party platforms such as YouTube and Vimeo and is not hosted on our servers (see the section on this in [[copyright]]). What we can do there is remove the embed from our pages immediately — and we do — but the file itself remains with the hosting platform, and removing it for good needs a notice addressed to them. Our reply will tell you which of the two cases yours is, and point you to the right party wherever we know it.",
            },
          ],
        },
        {
          id: "counter-notice",
          heading: "5. Counter-notice",
          blocks: [
            {
              kind: "p",
              text: "If your material was removed and you believe that was a mistake — because you hold the rights, have a licence, or the use is lawful — you may file a counter-notice to {{copyright}} containing:",
            },
            {
              kind: "list",
              ordered: true,
              items: [
                "Identification of the material removed and where it appeared before removal.",
                "A statement, under penalty of liability, that you believe in good faith the removal resulted from a mistake or misidentification.",
                "Your name, address, email and telephone number.",
                "Your signature.",
              ],
            },
            {
              kind: "p",
              text: "On receiving a complete counter-notice we forward it to the original complainant. If they do not tell us within 10 business days that they have commenced legal proceedings, we may restore the material.",
            },
          ],
        },
        {
          id: "repeat-infringers",
          heading: "6. Repeat infringers",
          blocks: [
            {
              kind: "p",
              text: "We terminate the accounts of repeat infringers. In practice: two valid, unchallenged notices lead to a formal warning, and a third to permanent termination and a bar on re-registration.",
            },
            {
              kind: "p",
              text: "Notices that were withdrawn, or successfully rebutted by a counter-notice, do not count.",
            },
          ],
        },
      ],
    },
  },
};
