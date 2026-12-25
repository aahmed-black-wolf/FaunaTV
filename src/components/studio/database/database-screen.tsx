"use client";

import { ChartCard, InfoBanner } from "@/components/studio/shared/chart-card";
import { DataTable } from "@/components/studio/shared/data-table";
import { KpiTile } from "@/components/studio/shared/kpi-tile";
import { PageSection } from "@/components/studio/shared/page-section";
import { RpcBoundary } from "@/components/studio/shared/rpc-boundary";
import { DatabaseIcon } from "@/components/ui/icon";
import { useDatabaseStats } from "@/hooks/studio/use-analytics";
import { formatBytes } from "@/lib/studio/format-bytes";

export function DatabaseScreen() {
  return (
    <>
      <PageSection id="database" title="قاعدة البيانات والتخزين">
        <DatabaseStats />
      </PageSection>
      <PageSection
        id="backup"
        title="النسخ الاحتياطي"
        subtitle="إدارة النسخ الاحتياطي التلقائي — قادم قريبًا"
      >
        <p className="rounded-3xl border border-dashed border-edge-strong bg-white/[0.02] p-10 text-center text-sm text-neutral-400">
          إدارة النسخ الاحتياطي ليست مُفعَّلة بعد — محجوزة لتحسين مستقبلي. Supabase يحتفظ بنسخ
          احتياطية تلقائية على مستوى المشروع بشكل مستقل عن هذه اللوحة.
        </p>
      </PageSection>
    </>
  );
}

function DatabaseStats() {
  const { state } = useDatabaseStats();
  return (
    <>
      <InfoBanner message="عدد الصفوف تقديري (pg_class.reltuples) لتفادي COUNT(*) بطيء على جداول كبيرة — الأسلوب المعتمد في أغلب لوحات قواعد البيانات." />
      <RpcBoundary state={state} skeletonRows={2}>
        {(s) => (
          <>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="relative overflow-hidden rounded-3xl border border-edge p-6">
                <div className="card-glass absolute inset-0" aria-hidden="true" />
                <div className="relative">
                  <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-accent-gold/10 text-accent-gold">
                    <DatabaseIcon className="h-4 w-4" />
                  </span>
                  <p dir="ltr" className="mt-5 font-heading text-3xl font-black text-white sm:text-4xl">
                    {formatBytes(s.storage_bytes)}
                  </p>
                  <p className="mt-2 text-xs font-semibold text-neutral-400">مساحة تخزين الوسائط</p>
                </div>
              </div>
              <KpiTile label="عدد الجداول" value={s.tables.length} icon={<DatabaseIcon className="h-4 w-4" />} />
            </div>
            <div className="mt-4">
              <ChartCard title="أحجام الجداول">
                <DataTable
                  rowKey={(r) => r.table}
                  emptyMessage="لا توجد جداول."
                  rows={s.tables}
                  columns={[
                    { key: "table", label: "الجدول" },
                    { key: "rows", label: "الصفوف (تقديري)" },
                    { key: "size_bytes", label: "الحجم", render: (r) => formatBytes(r.size_bytes) },
                  ]}
                />
              </ChartCard>
            </div>
          </>
        )}
      </RpcBoundary>
    </>
  );
}
