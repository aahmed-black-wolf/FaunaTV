"use client";

import { EditorPanel } from "@/components/studio/shared/editor-panel";
import { ToggleSwitch } from "@/components/studio/shared/field";
import { SelectField, TextAreaField, TextField } from "@/components/studio/shared/form-field";
import { ImageUploadField } from "@/components/studio/shared/image-upload-field";
import { TranslateBar } from "@/components/studio/shared/translate-bar";
import type { EntityEditor } from "@/hooks/studio/use-entity-editor";
import type { Category } from "@/lib/catalog/categories";
import {
  formatStats,
  legendValuePairs,
  parseStats,
  type LegendValues,
} from "@/lib/schemas/studio/legend";
import { categoryName } from "@/lib/studio/category-name";
import { getLocalizationStatus } from "@/lib/studio/localization-status";
import type { LegendInsert, LegendRow } from "@/types/database";
import { LegendPreview } from "./legend-preview";
import { WorldMultiSelect } from "./world-multi-select";

const PAIR_GRID = "grid gap-2 sm:grid-cols-2";

export function LegendForm({
  editor,
  categories,
}: {
  editor: EntityEditor<LegendRow, LegendInsert, LegendValues>;
  categories: Category[];
}) {
  const { form, values, setField } = editor;
  const selectable = categories.filter((category) => category.isActive);
  const isInactive = !selectable.some((category) => category.slug === values.category);

  const translate = async () => {
    const stats = Object.entries(parseStats(values.statsText) ?? {});
    const translated = await editor.translate(stats.map(([key, value]) => ({ key, value })));
    if (Object.keys(translated).length > 0) setField("statsTextEn", formatStats(translated));
  };

  return (
    <EditorPanel
      title={editor.editingId ? "تعديل الأسطورة" : "إنشاء أسطورة جديدة"}
      submitLabel="إنشاء الأسطورة"
      editor={editor}
      localization={getLocalizationStatus(legendValuePairs(values))}
      preview={
        <LegendPreview legend={values} categoryLabel={categoryName(categories, values.category)} />
      }
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <SelectField
          key={categories.length > 0 ? "ready" : "loading"}
          form={form}
          name="category"
          label="القسم"
          onChange={(event) => {
            const picked = selectable.find((category) => category.slug === event.target.value);
            if (picked?.isPremiumByDefault) setField("is_premium", true);
          }}
        >
          {selectable.map((category) => (
            <option key={category.slug} value={category.slug}>
              {`${category.nameAr} (${category.slug})${category.isPremiumByDefault ? " — بريميوم" : ""}`}
            </option>
          ))}
          {isInactive && (
            <option value={values.category}>
              {`${categoryName(categories, values.category)} (${values.category}) — غير مفعّل`}
            </option>
          )}
        </SelectField>
        <TextField form={form} name="slug" label="المعرف (Slug)" dir="ltr" placeholder="scarface" />
      </div>

      <TranslateBar
        title="الترجمة إلى الإنجليزية بالذكاء الاصطناعي"
        hint="اكتب الحقول العربية ثم اضغط الزر لتوليد نظيرها الإنجليزي السينمائي، ثم عدّله كما تشاء."
        loading={editor.isTranslating}
        onTranslate={() => void translate()}
      />

      <div className={PAIR_GRID}>
        <TextField form={form} name="name" label="الاسم" placeholder="Scarface" />
        <TextField form={form} name="name_en" label="Name" english />
      </div>
      <div className={PAIR_GRID}>
        <TextField
          form={form}
          name="title"
          label="العنوان الرئيسي"
          placeholder="ملك ماساي مارا بلا منازع"
        />
        <TextField form={form} name="title_en" label="Title" english />
      </div>
      <div className={PAIR_GRID}>
        <TextField
          form={form}
          name="badge"
          label="الشارة (Badge)"
          placeholder="🏅 THE UNDISPUTED KING"
        />
        <TextField form={form} name="badge_en" label="Badge" english />
      </div>
      <div className={PAIR_GRID}>
        <TextField
          form={form}
          name="sub_category"
          label="التصنيف الفرعي (اختياري)"
          placeholder="الأسود"
        />
        <TextField form={form} name="sub_category_en" label="Sub-category" english />
      </div>

      <WorldMultiSelect
        value={values.world_ids}
        onChange={(worldIds) => setField("world_ids", worldIds)}
      />
      <ToggleSwitch
        label="عرض الأسطورة في تبويب 'الكل' الرئيسي للقسم"
        checked={values.is_featured}
        onChange={(checked) => setField("is_featured", checked)}
      />
      <ToggleSwitch
        label="محتوى مميز — يتطلب اشتراكًا أو شراءً لعرض الفصول والفيديوهات"
        checked={values.is_premium}
        onChange={(checked) => setField("is_premium", checked)}
      />

      <div className={PAIR_GRID}>
        <TextAreaField form={form} name="quote" label="الاقتباس السينمائي" className="min-h-16" />
        <TextAreaField
          form={form}
          name="quote_en"
          label="Cinematic quote"
          english
          className="min-h-16"
        />
      </div>
      <div className={PAIR_GRID}>
        <TextAreaField form={form} name="desc_text" label="الوصف" />
        <TextAreaField form={form} name="desc_text_en" label="Description" english />
      </div>
      <ImageUploadField form={form} name="card_image_url" label="صورة البطاقة (PNG)" />
      <ImageUploadField form={form} name="backdrop_image_url" label="صورة الخلفية (اختياري)" />
      <div className={PAIR_GRID}>
        <TextAreaField
          form={form}
          name="statsText"
          label="الإحصائيات (JSON)"
          dir="ltr"
          className="min-h-20 font-mono text-xs"
          placeholder='{"سنوات الهيمنة": "14"}'
        />
        <TextAreaField
          form={form}
          name="statsTextEn"
          label="Stats (JSON)"
          english
          className="min-h-20 font-mono text-xs"
          placeholder='{"Years of dominance": "14"}'
        />
      </div>
    </EditorPanel>
  );
}
