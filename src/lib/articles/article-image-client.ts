const ENDPOINT = "/api/blog/image";

async function send(init: RequestInit): Promise<void> {
  const response = await fetch(ENDPOINT, init);
  if (response.ok) return;
  const body = (await response.json().catch(() => null)) as { error?: string } | null;
  throw new Error(body?.error ?? "فشلت العملية.");
}

export async function fetchCanEditArticleImage(): Promise<boolean> {
  const response = await fetch(ENDPOINT);
  if (!response.ok) return false;
  return ((await response.json()) as { canEdit: boolean }).canEdit;
}

/** Sets the featured image of the article and its translation, replacing any previous one. */
export function uploadArticleImage(articleId: string, file: File): Promise<void> {
  const body = new FormData();
  body.append("file", file);
  body.append("articleId", articleId);
  return send({ method: "PUT", body });
}

export function removeArticleImage(articleId: string): Promise<void> {
  return send({
    method: "DELETE",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ articleId }),
  });
}
