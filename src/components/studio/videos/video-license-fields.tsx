"use client";

import type { UseFormReturn } from "react-hook-form";
import { ToggleSwitch } from "@/components/studio/shared/field";
import { SelectField, TextField } from "@/components/studio/shared/form-field";
import type { VideoValues } from "@/lib/schemas/studio/video";
import { VIDEO_LICENSE_TYPES, type VideoLicenseType } from "@/types/database";

const LICENSE_TYPE_LABELS: Record<VideoLicenseType, string> = {
  owned: "إنتاج خاص بنا — نملك الحقوق كاملة",
  licensed: "مرخّص تجاريًا — لدينا ترخيص بيع/عرض",
  public_domain: "ملكية عامة (Public Domain)",
  creative_commons: "المشاع الإبداعي (Creative Commons)",
  permission: "إذن كتابي من صاحب الحق",
  fair_use: "استخدام مشروع/عادل — مقتطف قصير مع نسبة",
};

export function VideoLicenseFields({
  form,
  cleared,
  onClearedChange,
}: {
  form: UseFormReturn<VideoValues>;
  cleared: boolean;
  onClearedChange: (cleared: boolean) => void;
}) {
  return (
    <div
      className={`rounded-2xl border p-4 transition-colors duration-300 ${
        cleared
          ? "border-emerald-400/30 bg-emerald-500/[0.06]"
          : "border-amber-400/25 bg-amber-500/[0.05]"
      }`}
    >
      <p className="mb-1 text-xs font-bold text-neutral-200">حقوق النشر والترخيص</p>
      <p className="mb-3 text-micro leading-relaxed text-neutral-400">
        فعّل هذا المفتاح إذا كان لديك ترخيص بيع/عرض تجاري لهذا الفيلم، أو كان الفيلم ملكية عامة. هذا
        إقرار منك يُحفظ مع الفيلم في السجل — لا يفتح محتوى ولا يغيّر أي صلاحية.
      </p>
      <ToggleSwitch
        label="لديّ ترخيص تجاري لهذا الفيلم أو أنه ملكية عامة"
        checked={cleared}
        onChange={onClearedChange}
      />
      {cleared && (
        <div className="mt-4 space-y-3">
          <SelectField form={form} name="license_type" label="أساس الحق">
            <option value="">— اختر الأساس —</option>
            {VIDEO_LICENSE_TYPES.map((type) => (
              <option key={type} value={type}>
                {LICENSE_TYPE_LABELS[type]}
              </option>
            ))}
          </SelectField>
          <TextField
            form={form}
            name="license_source"
            label="صاحب الحق أو مرجع الترخيص"
            placeholder="اسم المالك، رقم الترخيص، رابط رخصة المشاع الإبداعي، أو الأرشيف المصدر"
          />
          <TextField
            form={form}
            name="license_note"
            label="ملاحظات (نطاق الترخيص، مدته، صيغة النسبة المطلوبة)"
            placeholder="اختياري"
          />
        </div>
      )}
    </div>
  );
}
