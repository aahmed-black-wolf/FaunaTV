import { refreshPublicCatalog } from "@/lib/studio/actions";
import { showToast } from "@/state/ui/toast-state";

/** The edit itself is already saved here, so a failure only means the public site shows it later. */
export async function refreshCatalogAfterEdit(): Promise<void> {
  try {
    await refreshPublicCatalog();
  } catch {
    showToast("error", "تم الحفظ، لكن ظهور التعديل على الموقع قد يتأخر حتى ساعة.");
  }
}
