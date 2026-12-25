"use client";

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import {
  useActivityTimeseries,
  useHealthStatus,
  useOnlineNow,
  useOverviewStats,
  useRecentActivityFeed,
  useRecentEvents,
  useTopLegends,
  useTopVideos,
} from "@/hooks/studio/use-analytics";
import { KpiTile } from "@/components/studio/shared/kpi-tile";
import { StatusPill } from "@/components/studio/shared/status-pill";
import { ActivityFeed } from "@/components/studio/shared/activity-feed";
import { ChartCard, InfoBanner } from "@/components/studio/shared/chart-card";
import { RpcBoundary } from "@/components/studio/shared/rpc-boundary";
import { averageVitals } from "@/lib/studio/average-vitals";
import { CHART_COLORS, chartTooltipStyle, chartAxisStyle } from "@/lib/studio/chart-theme";
import { UserIcon, PlayIcon, CompassIcon, ClockIcon, ZapIcon, AlertIcon, ShieldIcon } from "@/components/ui/icon";

function CriticalAlertsCard() {
  const { state } = useRecentEvents("error", 5);
  return (
    <ChartCard title="تنبيهات حرجة" subtitle="آخر 5 أخطاء غير معالجة">
      <RpcBoundary state={state} skeletonRows={1}>
        {(events) =>
          events.length === 0 ? (
            <p className="py-6 text-center text-xs text-neutral-500">لا توجد أخطاء حديثة — كل شيء يعمل بسلاسة.</p>
          ) : (
            <ul className="space-y-2">
              {events.map((e) => (
                <li key={e.id} className="flex items-start gap-2 rounded-xl border border-red-500/10 bg-red-500/[0.03] px-3 py-2">
                  <AlertIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-red-400" />
                  <span className="min-w-0 truncate text-xs text-neutral-300">{String(e.metadata.message ?? "خطأ غير معروف")}</span>
                </li>
              ))}
            </ul>
          )
        }
      </RpcBoundary>
    </ChartCard>
  );
}

function SecurityAlertsCard() {
  const { state } = useRecentEvents("security", 5);
  return (
    <ChartCard title="تنبيهات أمنية" subtitle="آخر 5 محاولات مشبوهة">
      <RpcBoundary state={state} skeletonRows={1}>
        {(events) =>
          events.length === 0 ? (
            <p className="py-6 text-center text-xs text-neutral-500">لا توجد تنبيهات أمنية حديثة.</p>
          ) : (
            <ul className="space-y-2">
              {events.map((e) => (
                <li key={e.id} className="flex items-start gap-2 rounded-xl border border-amber-500/10 bg-amber-500/[0.03] px-3 py-2">
                  <ShieldIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-400" />
                  <span className="min-w-0 truncate text-xs text-neutral-300">
                    {String(e.metadata.subtype ?? "حدث أمني")} — {String(e.metadata.email ?? "")}
                  </span>
                </li>
              ))}
            </ul>
          )
        }
      </RpcBoundary>
    </ChartCard>
  );
}

function PerformanceStrip() {
  const { state } = useRecentEvents("vital", 300);
  const averages = state.status === "ready" ? averageVitals(state.data) : {};

  return (
    <ChartCard title="ملخص الأداء" subtitle="Core Web Vitals — متوسط حقيقي">
      <RpcBoundary state={state} skeletonRows={1}>
        {() =>
          Object.keys(averages).length === 0 ? (
            <p className="py-6 text-center text-xs text-neutral-500">لا توجد قياسات أداء بعد.</p>
          ) : (
            <div className="grid grid-cols-2 gap-3">
              {Object.entries(averages).map(([name, value]) => (
                <div key={name} className="rounded-xl border border-edge bg-white/[0.02] px-3 py-2 text-center">
                  <p dir="ltr" className="font-heading text-lg font-black text-white">
                    {Math.round(value * 100) / 100}
                  </p>
                  <p className="text-nano text-neutral-500">{name}</p>
                </div>
              ))}
            </div>
          )
        }
      </RpcBoundary>
    </ChartCard>
  );
}

export function OverviewScreen() {
  const health = useHealthStatus();
  const { state: overviewState } = useOverviewStats();
  const { state: timeseriesState } = useActivityTimeseries(30);
  const { state: feedState } = useRecentActivityFeed(20);
  const { state: topLegendState } = useTopLegends(1);
  const { state: topVideoState } = useTopVideos(1);
  const online = useOnlineNow();

  const todaysActivity =
    timeseriesState.status === "ready" ? timeseriesState.data[timeseriesState.data.length - 1] : null;

  return (
    <div>
      <div className="mb-8">
        {health.status === "loading" && (
          <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="skeleton h-16 rounded-2xl" />
            ))}
          </div>
        )}
        {health.status === "error" && <InfoBanner message={`تعذر فحص حالة الأنظمة: ${health.message}`} />}
        {health.status === "ready" && (
          <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-5">
            <StatusPill label="الموقع" status={health.data.website.status} latencyMs={health.data.website.latencyMs} />
            <StatusPill label="API" status={health.data.api.status} latencyMs={health.data.api.latencyMs} />
            <StatusPill label="Supabase" status={health.data.supabase.status} latencyMs={health.data.supabase.latencyMs} />
            <StatusPill label="المصادقة" status={health.data.auth.status} latencyMs={health.data.auth.latencyMs} />
            <StatusPill label="التخزين" status={health.data.storage.status} latencyMs={health.data.storage.latencyMs} />
          </div>
        )}
      </div>

      <RpcBoundary state={overviewState} skeletonRows={6}>
        {(s) => (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
            <KpiTile label="نشطون اليوم" value={s.active_users_today} icon={<UserIcon className="h-4 w-4" />} />
            <KpiTile label="مستخدمون جدد اليوم" value={s.new_users_today} icon={<UserIcon className="h-4 w-4" />} />
            <KpiTile label="متصلون الآن" value={online ?? 0} icon={<ZapIcon className="h-4 w-4" />} />
            <KpiTile
              label="فيديوهات اليوم"
              value={todaysActivity?.video_plays ?? 0}
              icon={<PlayIcon className="h-4 w-4" />}
            />
            <RpcBoundary state={topLegendState} skeletonRows={1}>
              {(rows) => (
                <KpiTile
                  label="الأكثر مشاهدة"
                  valueLabel={rows[0]?.name}
                  icon={<CompassIcon className="h-4 w-4" />}
                />
              )}
            </RpcBoundary>
            <RpcBoundary state={topVideoState} skeletonRows={1}>
              {(rows) => (
                <KpiTile label="الفيديو الأبرز" valueLabel={rows[0]?.title} icon={<PlayIcon className="h-4 w-4" />} />
              )}
            </RpcBoundary>
          </div>
        )}
      </RpcBoundary>

      <div className="mt-8">
        <ChartCard title="نبض المنصة" subtitle="آخر 30 يومًا — مشاهدات، تسجيلات، تشغيلات، وقراءات">
          <RpcBoundary state={timeseriesState} skeletonRows={1}>
            {(points) => (
              <div dir="ltr" className="h-80 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={points}>
                    <CartesianGrid stroke={CHART_COLORS.grid} vertical={false} />
                    <XAxis dataKey="day" tick={chartAxisStyle} tickFormatter={(v: string) => v.slice(5)} />
                    <YAxis tick={chartAxisStyle} allowDecimals={false} />
                    <Tooltip contentStyle={chartTooltipStyle} />
                    <Legend wrapperStyle={{ fontSize: 11 }} />
                    <Line type="monotone" dataKey="pageviews" name="مشاهدات" stroke={CHART_COLORS.gold} strokeWidth={2} dot={false} />
                    <Line type="monotone" dataKey="new_users" name="تسجيلات" stroke={CHART_COLORS.palette[1]} strokeWidth={2} dot={false} />
                    <Line type="monotone" dataKey="video_plays" name="تشغيلات" stroke={CHART_COLORS.palette[2]} strokeWidth={2} dot={false} />
                    <Line type="monotone" dataKey="chapter_reads" name="قراءات" stroke={CHART_COLORS.palette[3]} strokeWidth={2} dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            )}
          </RpcBoundary>
        </ChartCard>
      </div>

      <div className="mt-8 grid gap-4 lg:grid-cols-3">
        <ChartCard title="النشاط المباشر" subtitle="آخر الأحداث عبر المنصة">
          <RpcBoundary state={feedState} skeletonRows={1}>
            {(items) => <ActivityFeed items={items} />}
          </RpcBoundary>
        </ChartCard>
        <CriticalAlertsCard />
        <SecurityAlertsCard />
      </div>

      <div className="mt-4">
        <PerformanceStrip />
      </div>

      <div className="mt-6">
        <ChartCard title="مدة الجلسة ومعدل الارتداد" subtitle="من نشاط اليوم">
          <RpcBoundary state={overviewState} skeletonRows={1}>
            {(s) => (
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                <div className="text-center">
                  <p dir="ltr" className="font-heading text-2xl font-black text-white">{s.avg_session_seconds}s</p>
                  <p className="mt-1 flex items-center justify-center gap-1 text-micro text-neutral-500">
                    <ClockIcon className="h-3 w-3" /> متوسط الجلسة
                  </p>
                </div>
                <div className="text-center">
                  <p dir="ltr" className="font-heading text-2xl font-black text-white">{s.bounce_rate_percent}%</p>
                  <p className="mt-1 text-micro text-neutral-500">معدل الارتداد</p>
                </div>
                <div className="text-center">
                  <p dir="ltr" className="font-heading text-2xl font-black text-white">{s.returning_users}</p>
                  <p className="mt-1 text-micro text-neutral-500">مستخدمون عائدون</p>
                </div>
              </div>
            )}
          </RpcBoundary>
        </ChartCard>
      </div>
    </div>
  );
}
