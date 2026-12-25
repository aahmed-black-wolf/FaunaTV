/** Calls one of our own admin endpoints and turns its `{ error }` body into a thrown Error. */
export async function postJson<T>(url: string, body: unknown, fallbackError: string): Promise<T> {
  let response: Response;
  try {
    response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
  } catch {
    throw new Error("تعذّر الاتصال بالخادم.");
  }
  const data = (await response.json().catch(() => null)) as (T & { error?: string }) | null;
  if (!response.ok || !data) throw new Error(data?.error ?? fallbackError);
  return data;
}
