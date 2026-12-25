export const PRIMARY_SUPER_ADMIN_EMAIL = (
  process.env.PRIMARY_SUPER_ADMIN_EMAIL ?? "osamaeldeep113@gmail.com"
)
  .trim()
  .toLowerCase();

export function isPrimarySuperAdmin(email: string | null | undefined): boolean {
  if (!email) return false;
  return email.trim().toLowerCase() === PRIMARY_SUPER_ADMIN_EMAIL;
}
