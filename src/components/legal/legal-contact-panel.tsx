import { useTranslations } from "next-intl";
import type { Locale } from "@/i18n/routing";
import { LEGAL_EMAILS, RESPONSE_TIMES, type LegalEmailKey } from "@/lib/legal/entity";
import { ClockIcon } from "@/components/ui/icon";

type Channel = {
  email: LegalEmailKey;
  sla: keyof typeof RESPONSE_TIMES;
  label: Record<Locale, string>;
  description: Record<Locale, string>;
};

const CHANNELS: Channel[] = [
  {
    email: "support",
    sla: "support",
    label: { ar: "الدعم العام", en: "General support" },
    description: {
      ar: "الحساب، المشاهدة، المشكلات التقنية، والاعتراض على قرارات المراجعة.",
      en: "Accounts, viewing, technical problems, and appeals against moderation decisions.",
    },
  },
  {
    email: "legal",
    sla: "legal",
    label: { ar: "الشؤون القانونية", en: "Legal" },
    description: {
      ar: "الاستفسارات التعاقدية، والإشعارات الرسمية، وطلبات الجهات الرسمية.",
      en: "Contractual enquiries, formal notices, and requests from authorities.",
    },
  },
  {
    email: "privacy",
    sla: "privacy",
    label: { ar: "الخصوصية والبيانات", en: "Privacy & data" },
    description: {
      ar: "الوصول إلى بياناتك أو تصحيحها أو حذفها، والاعتراض على المعالجة.",
      en: "Accessing, correcting or deleting your data, and objecting to processing.",
    },
  },
  {
    email: "copyright",
    sla: "legal",
    label: { ar: "حقوق النشر", en: "Copyright" },
    description: {
      ar: "إشعارات الانتهاك، والإشعارات المضادة، وطلبات الترخيص.",
      en: "Infringement notices, counter-notices, and licensing requests.",
    },
  },
];

export function LegalContactPanel({ locale }: { locale: Locale }) {
  const t = useTranslations();

  return (
    <section
      aria-labelledby="legal-contact"
      className="mt-24 rounded-3xl border border-edge bg-white/[0.02] p-8 md:p-12"
    >
      <div className="flex items-center gap-3">
        <span
          aria-hidden="true"
          className="h-px w-10 bg-gradient-to-l from-accent-gold/45 to-transparent"
        />
        <span className="text-micro font-bold tracking-[0.26em] text-accent-gold/70">
          {t("legal.contactEyebrow")}
        </span>
      </div>

      <h2 id="legal-contact" className="mt-3 font-heading text-h3 font-black text-white">
        {t("legal.contactTitle")}
      </h2>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-neutral-400">
        {t("legal.contactSubtitle")}
      </p>

      <ul className="mt-9 grid gap-4 sm:grid-cols-2">
        {CHANNELS.map((channel) => (
          <li key={channel.email}>
            <a
              href={`mailto:${LEGAL_EMAILS[channel.email]}`}
              className="group flex h-full flex-col rounded-2xl border border-edge bg-white/[0.02] p-5 transition-all duration-300 hover:border-accent-gold/40 hover:bg-accent-gold/[0.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold/60 md:p-6"
            >
              <span className="font-heading text-body font-bold text-white transition-colors duration-300 group-hover:text-accent-gold">
                {channel.label[locale]}
              </span>
              <span
                dir="ltr"
                className="mt-1.5 text-caption font-semibold text-accent-gold/90 [unicode-bidi:isolate]"
              >
                {LEGAL_EMAILS[channel.email]}
              </span>
              <span className="mt-3 flex-1 text-caption leading-[1.75] text-neutral-500">
                {channel.description[locale]}
              </span>
              <span className="mt-4 inline-flex items-center gap-2 text-caption text-neutral-400">
                <ClockIcon className="h-3.5 w-3.5 text-accent-gold/60" />
                <span className="text-neutral-500">{t("legal.responseLabel")}:</span>
                <span className="font-semibold text-neutral-300">
                  {RESPONSE_TIMES[channel.sla][locale]}
                </span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
