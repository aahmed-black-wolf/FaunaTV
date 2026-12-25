export const CARD_COLUMNS =
  "id,slug,name,name_en,title,title_en,category,sub_category,sub_category_en,quote,quote_en,badge,badge_en,desc_text,desc_text_en,card_image_url,backdrop_image_url,is_featured,is_premium,created_at";

export const LEGEND_COLUMNS =
  "id,slug,name,name_en,title,title_en,category,sub_category,sub_category_en,quote,quote_en,badge,badge_en,desc_text,desc_text_en,card_image_url,backdrop_image_url,accent_color,stats,stats_en,is_featured,is_premium,created_at";

export const STORY_CHAPTER_COLUMNS =
  "id,legend_id,chapter_number,title,content,quote,image_url,display_order,title_en,content_en,quote_en";

export const TIMELINE_COLUMNS =
  "id,legend_id,year,title,description,badge,display_order,title_en,description_en,badge_en";

export const LEGEND_VIDEO_COLUMNS =
  "id,legend_id,title,video_type,source_url,source_url_en,poster_url,poster_url_en,youtube_url,youtube_id,chapters,display_order,created_at,title_en,youtube_url_en,youtube_id_en,audio_lang,license_cleared,license_type,license_source,license_note";

export const RELATED_COLUMNS =
  "id,slug,name,name_en,title,title_en,category,sub_category,sub_category_en,quote,quote_en,badge,badge_en,card_image_url,backdrop_image_url,is_featured,is_premium";

export const RELATED_CANDIDATE_LIMIT = 20;

export const FEED_VIDEO_COLUMNS =
  "id,title,title_en,source_url,source_url_en,poster_url,poster_url_en,youtube_id,youtube_id_en,video_type,created_at,legend_id";

export const WORLD_COLUMNS = "id,name,name_en,cover_image_url,created_at";

export const CATEGORY_COLUMNS =
  "id,name_ar,name_en,description_ar,description_en,default_is_premium,is_active,sort_order,theme_tint";
