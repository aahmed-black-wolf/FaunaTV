import { postJson } from "./http";

export type VideoProbe = { bytes: number | null; contentType: string; acceptsRanges: boolean };

export function probeVideoFile(url: string): Promise<VideoProbe> {
  return postJson<VideoProbe>("/api/video-probe", { url }, "تعذر فحص الملف.");
}
