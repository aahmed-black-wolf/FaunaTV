"use client";

import { useState } from "react";
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import type { LocalizationCategoryStats } from "@/lib/db/admin-analytics";
import {
  useActivityHeatmap,
  useGeoBreakdown,
  useLeastViewedLegends,
  useLocalizationStats,
  useMostActiveUsers,
  useOverviewStats,
  usePageviewBreakdown,
  useSearchStats,
  useSeoAudit,
  useTopLegends,
  useTopStories,
  useTopVideos,
  useTopWorlds,
  useTrafficSources,
  useTrendingLegends,
} from "@/hooks/studio/use-analytics";
import { PageSection } from "@/components/studio/shared/page-section";
import { SectionNav } from "@/components/studio/shared/section-nav";
import { SegmentedToggle } from "@/components/studio/shared/segmented-toggle";
import { KpiTile } from "@/components/studio/shared/kpi-tile";
import { Heatmap } from "@/components/studio/shared/heatmap";
import { ChartCard } from "@/components/studio/shared/chart-card";
import { DataTable } from "@/components/studio/shared/data-table";
import { RpcBoundary } from "@/components/studio/shared/rpc-boundary";
import { CHART_COLORS, chartTooltipStyle, chartAxisStyle } from "@/lib/studio/chart-theme";
import { CompassIcon, PlayIcon, HomeIcon, ClockIcon, TrendingIcon, AlertIcon } from "@/components/ui/icon";

const NAV_ITEMS = [
  { id: "publishing", label: "الإحصاءات العامة" },
  { id: "legends", label: "الأساطير" },
  { id: "videos", label: "الفيديوهات" },
  { id: "stories", label: "الفصول" },
  { id: "worlds", label: "العوالم" },
  { id: "search", label: "البحث" },
  { id: "audience", label: "الجمهور والاكتشاف" },
  { id: "health", label: "جاهزية المحتوى" },
];

const SOURCE_LABELS: Record<string, string> = {
  google: "Google",
  direct: "زيارة مباشرة",
  facebook: "Facebook",
  twitter: "X / Twitter",
  instagram: "Instagram",
  whatsapp: "WhatsApp",
  youtube: "YouTube",
  discord: "Discord",
  reddit: "Reddit",
  other: "أخرى",
};

function RankedBar({ data }: { data: { key: string; count: number }[] }) {
  if (data.length === 0) return <p className="py-6 text-center text-xs text-neutral-500">لا توجد بيانات بعد.</p>;
  return (
    <div dir="ltr" className="h-52 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <CartesianGrid stroke={CHART_COLORS.grid} vertical={false} />
          <XAxis dataKey="key" tick={chartAxisStyle} />
          <YAxis tick={chartAxisStyle} allowDecimals={false} />
          <Tooltip contentStyle={chartTooltipStyle} />
          <Bar dataKey="count" fill={CHART_COLORS.gold} radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

function LegendsPerformance() {
  const [mode, setMode] = useState<"top" | "trending" | "least">("top");
  const top = useTopLegends(10);
  const trending = useTrendingLegends(10);
  const least = useLeastViewedLegends(10);

  return (
    <ChartCard
      title="أداء الأساطير"
      subtitle="الأكثر مشاهدة، الرائجة هذا الأسبوع، والأقل مشاهدة — بضغطة واحدة"
      action={
        <SegmentedToggle
          value={mode}
          onChange={setMode}
          options={[
            { value: "top", label: "الأكثر مشاهدة" },
            { value: "trending", label: "الرائجة" },
            { value: "least", label: "الأقل مشاهدة" },
          ]}
        />
      }
    >
      {mode === "top" && (
        <RpcBoundary state={top.state} skeletonRows={1}>
          {(rows) => (
            <DataTable
              rowKey={(r) => r.legend_id}
              emptyMessage="لا توجد مشاهدات مسجَّلة بعد."
              rows={rows}
              columns={[
                { key: "name", label: "الاسم" },
                { key: "view_count", label: "المشاهدات" },
              ]}
            />
          )}
        </RpcBoundary>
      )}
      {mode === "trending" && (
        <RpcBoundary state={trending.state} skeletonRows={1}>
          {(rows) => (
            <DataTable
              rowKey={(r) => r.legend_id}
              emptyMessage="لا يوجد نشاط حديث بعد."
              rows={rows}
              columns={[
                { key: "name", label: "الاسم" },
                { key: "recent_views", label: "مشاهدات الأسبوع" },
              ]}
            />
          )}
        </RpcBoundary>
      )}
      {mode === "least" && (
        <RpcBoundary state={least.state} skeletonRows={1}>
          {(rows) => (
            <DataTable
              rowKey={(r) => r.legend_id}
              emptyMessage="لا توجد بيانات كافية بعد."
              rows={rows}
              columns={[
                { key: "name", label: "الاسم" },
                { key: "view_count", label: "المشاهدات" },
              ]}
            />
          )}
        </RpcBoundary>
      )}
    </ChartCard>
  );
}

function LocalizationBar({ label, stats }: { label: string; stats: LocalizationCategoryStats }) {
  const percent = stats.total > 0 ? Math.round((stats.complete / stats.total) * 100) : 0;
  return (
    <div>
      <div className="flex items-center justify-between text-xs">
        <span className="font-bold text-white">{label}</span>
        <span dir="ltr" className="text-neutral-400">
          {stats.complete} / {stats.total} · {percent}%
        </span>
      </div>
      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/5">
        <div className="h-full rounded-full bg-accent-gold transition-all duration-500" style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
}

export function AnalyticsScreen() {
  const { state: overviewState } = useOverviewStats();
  const { state: videosState } = useTopVideos(10);
  const { state: storiesState } = useTopStories(10);
  const { state: worldsState } = useTopWorlds(10);
  const { state: searchState } = useSearchStats(10);
  const { state: breakdownState } = usePageviewBreakdown();
  const { state: geoState } = useGeoBreakdown();
  const { state: trafficState } = useTrafficSources();
  const { state: activeUsersState } = useMostActiveUsers(8);
  const { state: heatmapState } = useActivityHeatmap();
  const { state: localizationState } = useLocalizationStats();
  const seoState = useSeoAudit();

  return (
    <div>
      <SectionNav items={NAV_ITEMS} />

      <div>
        <PageSection id="publishing" title="الإحصاءات العامة" subtitle="حجم الأرشيف الحالي">
          <RpcBoundary state={overviewState} skeletonRows={5}>
            {(s) => (
              <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-5">
                <KpiTile label="الأساطير" value={s.total_legends} icon={<CompassIcon className="h-4 w-4" />} />
                <KpiTile label="الفيديوهات" value={s.total_videos} icon={<PlayIcon className="h-4 w-4" />} />
                <KpiTile label="الفصول الروائية" value={s.total_stories} icon={<CompassIcon className="h-4 w-4" />} />
                <KpiTile label="أحداث الخط الزمني" value={s.total_timeline_events} icon={<ClockIcon className="h-4 w-4" />} />
                <KpiTile label="العوالم" value={s.total_worlds} icon={<HomeIcon className="h-4 w-4" />} />
              </div>
            )}
          </RpcBoundary>
        </PageSection>

        <PageSection id="legends" title="الأساطير">
          <LegendsPerformance />
        </PageSection>

        <PageSection id="videos" title="الفيديوهات">
          <ChartCard title="الأكثر مشاهدة">
            <RpcBoundary state={videosState} skeletonRows={1}>
              {(rows) => (
                <DataTable
                  rowKey={(r) => r.video_id}
                  emptyMessage="لا توجد تشغيلات مسجَّلة بعد."
                  rows={rows}
                  columns={[
                    { key: "title", label: "العنوان" },
                    { key: "legend_name", label: "الأسطورة", render: (r) => r.legend_name ?? "—" },
                    { key: "watch_count", label: "مرات البدء" },
                  ]}
                />
              )}
            </RpcBoundary>
          </ChartCard>
        </PageSection>

        <PageSection id="stories" title="الفصول الروائية">
          <ChartCard title="الأكثر قراءة">
            <RpcBoundary state={storiesState} skeletonRows={1}>
              {(rows) => (
                <DataTable
                  rowKey={(r) => r.chapter_id}
                  emptyMessage="لا توجد قراءات مسجَّلة بعد."
                  rows={rows}
                  columns={[
                    { key: "title", label: "الفصل" },
                    { key: "legend_name", label: "الأسطورة", render: (r) => r.legend_name ?? "—" },
                    { key: "read_count", label: "القراءات" },
                  ]}
                />
              )}
            </RpcBoundary>
          </ChartCard>
        </PageSection>

        <PageSection id="worlds" title="العوالم">
          <ChartCard title="الأفضل أداءً">
            <RpcBoundary state={worldsState} skeletonRows={1}>
              {(rows) => (
                <DataTable
                  rowKey={(r) => r.world_id}
                  emptyMessage="لا توجد بيانات كافية بعد."
                  rows={rows}
                  columns={[
                    { key: "name", label: "العالم" },
                    { key: "view_count", label: "مشاهدات أساطيره" },
                  ]}
                />
              )}
            </RpcBoundary>
          </ChartCard>
        </PageSection>

        <PageSection id="search" title="البحث" subtitle="ماذا يبحث عنه الزوار">
          <RpcBoundary state={searchState} skeletonRows={2}>
            {(s) => (
              <>
                <div className="grid gap-4 sm:grid-cols-2">
                  <KpiTile label="إجمالي عمليات البحث" value={s.total_searches} icon={<TrendingIcon className="h-4 w-4" />} />
                  <KpiTile label="بحث بلا نتائج" value={s.no_result_searches} icon={<AlertIcon className="h-4 w-4" />} />
                </div>
                <div className="mt-4">
                  <ChartCard title="الكلمات الأكثر بحثًا">
                    <DataTable
                      rowKey={(r) => r.query}
                      emptyMessage="لا توجد عمليات بحث مسجَّلة بعد."
                      rows={s.top_queries}
                      columns={[
                        { key: "query", label: "الاستعلام" },
                        { key: "count", label: "عدد المرات" },
                      ]}
                    />
                  </ChartCard>
                </div>
              </>
            )}
          </RpcBoundary>
        </PageSection>

        <PageSection id="audience" title="الجمهور والاكتشاف" subtitle="من هم الزوار، وكيف ومتى يصلون">
          <div className="grid gap-4 lg:grid-cols-2">
            <ChartCard title="نوع الجهاز">
              <RpcBoundary state={breakdownState} skeletonRows={1}>
                {(b) => <RankedBar data={b.devices} />}
              </RpcBoundary>
            </ChartCard>
            <ChartCard title="المتصفح">
              <RpcBoundary state={breakdownState} skeletonRows={1}>
                {(b) => <RankedBar data={b.browsers} />}
              </RpcBoundary>
            </ChartCard>
            <ChartCard title="حسب الدولة">
              <RpcBoundary state={geoState} skeletonRows={1}>
                {(g) => <RankedBar data={g.countries} />}
              </RpcBoundary>
            </ChartCard>
            <ChartCard title="مصادر الزيارات">
              <RpcBoundary state={trafficState} skeletonRows={1}>
                {(rows) => {
                  const labeled = rows.map((r) => ({ ...r, label: SOURCE_LABELS[r.source] ?? r.source }));
                  return labeled.length === 0 ? (
                    <p className="py-6 text-center text-xs text-neutral-500">لا توجد زيارات مسجَّلة بعد.</p>
                  ) : (
                    <div dir="ltr" className="h-52 w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie data={labeled} dataKey="count" nameKey="label" innerRadius={45} outerRadius={75} paddingAngle={2}>
                            {labeled.map((entry, i) => (
                              <Cell key={entry.source} fill={CHART_COLORS.palette[i % CHART_COLORS.palette.length]} />
                            ))}
                          </Pie>
                          <Tooltip contentStyle={chartTooltipStyle} />
                          <Legend wrapperStyle={{ fontSize: 11 }} />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                  );
                }}
              </RpcBoundary>
            </ChartCard>
          </div>

          <div className="mt-4 grid gap-4 lg:grid-cols-2">
            <ChartCard title="القراء والمشاهدون الأكثر نشاطًا">
              <RpcBoundary state={activeUsersState} skeletonRows={1}>
                {(rows) => (
                  <DataTable
                    rowKey={(r) => r.user_id}
                    emptyMessage="لا يوجد نشاط مسجَّل بعد."
                    rows={rows}
                    columns={[
                      { key: "full_name", label: "المستخدم" },
                      { key: "pageview_count", label: "مشاهدات الصفحات" },
                    ]}
                  />
                )}
              </RpcBoundary>
            </ChartCard>
            <ChartCard title="خريطة النشاط الحرارية" subtitle="اليوم والساعة الأكثر نشاطًا">
              <RpcBoundary state={heatmapState} skeletonRows={1}>
                {(data) => <Heatmap data={data} />}
              </RpcBoundary>
            </ChartCard>
          </div>
        </PageSection>

        <PageSection id="health" title="جاهزية المحتوى" subtitle="اكتمال الترجمة والبيانات الوصفية — بيانات حقيقية محسوبة، وليست درجة مُلفَّقة">
          <div className="grid gap-4 lg:grid-cols-2">
            <ChartCard title="اكتمال الترجمة الإنجليزية">
              <RpcBoundary state={localizationState} skeletonRows={1}>
                {(s) => (
                  <div className="space-y-4">
                    <LocalizationBar label="الأساطير" stats={s.legends} />
                    <LocalizationBar label="الفصول الروائية" stats={s.chapters} />
                    <LocalizationBar label="الخط الزمني" stats={s.timeline} />
                    <LocalizationBar label="الفيديوهات" stats={s.videos} />
                    <LocalizationBar label="العوالم" stats={s.worlds} />
                  </div>
                )}
              </RpcBoundary>
            </ChartCard>
            <ChartCard title="اكتمال SEO">
              <RpcBoundary state={seoState} skeletonRows={1}>
                {(s) => (
                  <div className="grid grid-cols-2 gap-3">
                    <KpiTile label="نسبة الاكتمال" value={s.score} suffix="%" icon={<TrendingIcon className="h-4 w-4" />} />
                    <KpiTile label="بلا وصف" value={s.missingDescription} icon={<AlertIcon className="h-4 w-4" />} />
                    <KpiTile label="بلا صورة بطاقة" value={s.missingCardImage} icon={<AlertIcon className="h-4 w-4" />} />
                    <KpiTile label="بلا صورة خلفية" value={s.missingBackdropImage} icon={<AlertIcon className="h-4 w-4" />} />
                  </div>
                )}
              </RpcBoundary>
            </ChartCard>
          </div>
        </PageSection>
      </div>
    </div>
  );
}
