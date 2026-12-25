"use client";

import { useState } from "react";
import { ChartCard, InfoBanner } from "@/components/studio/shared/chart-card";
import { DataTable } from "@/components/studio/shared/data-table";
import { KpiTile } from "@/components/studio/shared/kpi-tile";
import { PageSection } from "@/components/studio/shared/page-section";
import { RpcBoundary } from "@/components/studio/shared/rpc-boundary";
import { SectionNav } from "@/components/studio/shared/section-nav";
import { AlertIcon, ShieldIcon, ZapIcon } from "@/components/ui/icon";
import { useRecentEvents } from "@/hooks/studio/use-analytics";
import { averageVitals } from "@/lib/studio/average-vitals";

const NAV_ITEMS = [
  { id: "security", label: "الأمان" },
  { id: "errors", label: "الأخطاء" },
  { id: "performance", label: "الأداء" },
];

const SUBTYPE_LABELS: Record<string, string> = {
  login_failed: "محاولة دخول فاشلة",
  admin_access_denied: "محاولة وصول للإدارة مرفوضة",
};

const VITAL_LABELS: Record<string, string> = {
  LCP: "أكبر عنصر مرئي (LCP)",
  CLS: "انزياح التخطيط (CLS)",
  INP: "زمن الاستجابة (INP)",
  TTFB: "زمن أول بايت (TTFB)",
  FCP: "أول عرض للمحتوى (FCP)",
};

export function SecurityScreen() {
  return (
    <>
      <SectionNav items={NAV_ITEMS} />
      <PageSection id="security" title="الأمان">
        <SecurityEvents />
      </PageSection>
      <PageSection id="errors" title="الأخطاء والتحذيرات">
        <ErrorLog />
      </PageSection>
      <PageSection id="performance" title="الأداء و Core Web Vitals">
        <WebVitals />
      </PageSection>
    </>
  );
}

function SecurityEvents() {
  const { state } = useRecentEvents("security", 300);
  const events = state.status === "ready" ? state.data : [];
  const count = (subtype: string) =>
    events.filter((event) => event.metadata.subtype === subtype).length;

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2">
        <KpiTile label="محاولات دخول فاشلة" value={count("login_failed")} icon={<AlertIcon className="h-4 w-4" />} />
        <KpiTile label="وصول للإدارة مرفوض" value={count("admin_access_denied")} icon={<ShieldIcon className="h-4 w-4" />} />
      </div>
      <div className="mt-4">
        <ChartCard title="السجل الكامل للأحداث الأمنية">
          <RpcBoundary state={state} skeletonRows={1}>
            {(events) => (
              <DataTable
                rowKey={(r) => r.id}
                emptyMessage="لا توجد أحداث أمنية مسجَّلة بعد."
                rows={events}
                columns={[
                  {
                    key: "subtype",
                    label: "النوع",
                    render: (r) => SUBTYPE_LABELS[String(r.metadata.subtype)] ?? String(r.metadata.subtype ?? "—"),
                  },
                  { key: "email", label: "البريد الإلكتروني", render: (r) => String(r.metadata.email ?? "—") },
                  { key: "occurred_at", label: "الوقت", render: (r) => new Date(r.occurred_at).toLocaleString("ar") },
                ]}
              />
            )}
          </RpcBoundary>
        </ChartCard>
      </div>
    </>
  );
}

function ErrorLog() {
  const { state } = useRecentEvents("error", 200);
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <ChartCard title="سجل الأخطاء الكامل">
      <RpcBoundary state={state} skeletonRows={1}>
        {(events) =>
          events.length === 0 ? (
            <p className="py-8 text-center text-xs text-neutral-500">لا توجد أخطاء مسجَّلة — سيظهر هنا أي خطأ فعلي فور حدوثه.</p>
          ) : (
            <ul className="space-y-2">
              {events.map((e) => {
                const message = String(e.metadata.message ?? "خطأ غير معروف");
                const stack = e.metadata.stack ? String(e.metadata.stack) : null;
                const isOpen = expanded === e.id;
                return (
                  <li key={e.id} className="rounded-xl border border-edge bg-white/[0.02] p-3">
                    <button
                      type="button"
                      onClick={() => setExpanded(isOpen ? null : e.id)}
                      className="flex w-full items-start justify-between gap-3 text-start"
                    >
                      <span className="flex min-w-0 items-start gap-2">
                        <AlertIcon className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
                        <span className="min-w-0">
                          <span className="block truncate text-sm font-semibold text-white">{message}</span>
                          <span className="mt-0.5 block text-xs text-neutral-500">
                            {e.path ?? "—"} · {new Date(e.occurred_at).toLocaleString("ar")}
                          </span>
                        </span>
                      </span>
                    </button>
                    {isOpen && stack && (
                      <pre dir="ltr" className="mt-3 max-h-48 overflow-auto rounded-lg bg-black/40 p-3 text-micro text-neutral-400">
                        {stack}
                      </pre>
                    )}
                  </li>
                );
              })}
            </ul>
          )
        }
      </RpcBoundary>
    </ChartCard>
  );
}

function WebVitals() {
  const { state } = useRecentEvents("vital", 500);
  const averages = state.status === "ready" ? averageVitals(state.data) : {};

  return (
    <>
      <InfoBanner message="القيم مأخوذة مباشرة من مكتبة web-vitals القياسية من متصفحات زوار فعليين. زمن استجابة API/Supabase واستخدام الذاكرة/المعالج غير مُتتبَّعين حاليًا." />
      <div className="mt-4">
        <RpcBoundary state={state} skeletonRows={5}>
          {() =>
            Object.keys(averages).length === 0 ? (
              <p className="py-8 text-center text-xs text-neutral-500">لا توجد قياسات أداء مسجَّلة بعد.</p>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {Object.entries(averages).map(([name, value]) => (
                  <KpiTile
                    key={name}
                    label={VITAL_LABELS[name] ?? name}
                    value={Math.round(value * 100) / 100}
                    icon={<ZapIcon className="h-4 w-4" />}
                    suffix={name === "CLS" ? "" : " ms"}
                  />
                ))}
              </div>
            )
          }
        </RpcBoundary>
      </div>
    </>
  );
}
