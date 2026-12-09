export function slugify(s: string) {
  return s.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}
export function formatDate(d: Date | null) {
  return d ? new Intl.DateTimeFormat("id-ID", { dateStyle: "long" }).format(d) : "";
}
