import "server-only";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { imageObjectPath } from "@/lib/storage";

const BUCKET = "blog-media";

/** Every table that can show a row of `blog_media`. Deleting one still in use would blank it there. */
const TABLES_WITH_IMAGES = ["blog_articles", "blog_animals", "blog_comparisons"];

/** Full access to the content database: only for routes that already checked the owner. */
function contentAdminDb(): SupabaseClient {
  const url = process.env.BLOG_SUPABASE_URL;
  const key = process.env.BLOG_SUPABASE_SECRET_KEY;
  if (!url || !key) throw new Error("BLOG_SUPABASE_URL and BLOG_SUPABASE_SECRET_KEY are required.");
  return createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
}

type ArticleRef = { translation_group_id: string; featured_image_id: string | null };

async function findArticle(db: SupabaseClient, articleId: string): Promise<ArticleRef | null> {
  const { data, error } = await db
    .from("blog_articles")
    .select("translation_group_id, featured_image_id")
    .eq("id", articleId)
    .maybeSingle<ArticleRef>();
  if (error) throw error;
  return data;
}

/** Both language versions share one image. */
async function linkImage(db: SupabaseClient, article: ArticleRef, mediaId: string | null) {
  const { error } = await db
    .from("blog_articles")
    .update({ featured_image_id: mediaId })
    .eq("translation_group_id", article.translation_group_id);
  if (error) throw error;
}

async function deleteMediaIfUnused(db: SupabaseClient, mediaId: string): Promise<void> {
  const uses = await Promise.all(
    TABLES_WITH_IMAGES.map((table) =>
      db.from(table).select("id", { count: "exact", head: true }).eq("featured_image_id", mediaId)
    )
  );
  const failed = uses.find((use) => use.error);
  if (failed) throw failed.error;
  if (uses.some((use) => (use.count ?? 0) > 0)) return;

  const { data, error } = await db
    .from("blog_media")
    .delete()
    .eq("id", mediaId)
    .select("storage_path")
    .single<{ storage_path: string | null }>();
  if (error) throw error;
  if (data.storage_path) await db.storage.from(BUCKET).remove([data.storage_path]);
}

/** The article already shows the right image here, so a leftover file is worth a log and no more. */
async function cleanUp(db: SupabaseClient, mediaId: string): Promise<void> {
  try {
    await deleteMediaIfUnused(db, mediaId);
  } catch (error) {
    console.error("[article-images] could not delete the replaced image", mediaId, error);
  }
}

/** Returns false when the article does not exist. The old image goes only after the new one is live. */
export async function setArticleImage(articleId: string, file: File): Promise<boolean> {
  const db = contentAdminDb();
  const article = await findArticle(db, articleId);
  if (!article) return false;

  const path = imageObjectPath(file.type);
  const bucket = db.storage.from(BUCKET);
  const upload = await bucket.upload(path, file, { contentType: file.type, upsert: false });
  if (upload.error) throw upload.error;

  const { data: media, error: mediaError } = await db
    .from("blog_media")
    .insert({
      storage_path: path,
      public_url: bucket.getPublicUrl(path).data.publicUrl,
      mime_type: file.type,
      bytes: file.size,
      source_name: "admin_upload",
    })
    .select("id")
    .single<{ id: string }>();
  if (mediaError) {
    await bucket.remove([path]);
    throw mediaError;
  }

  try {
    await linkImage(db, article, media.id);
  } catch (error) {
    await cleanUp(db, media.id);
    throw error;
  }
  if (article.featured_image_id) await cleanUp(db, article.featured_image_id);
  return true;
}

/** Returns false when there is no article or it has no image. */
export async function removeArticleImage(articleId: string): Promise<boolean> {
  const db = contentAdminDb();
  const article = await findArticle(db, articleId);
  if (!article?.featured_image_id) return false;

  await linkImage(db, article, null);
  await cleanUp(db, article.featured_image_id);
  return true;
}
