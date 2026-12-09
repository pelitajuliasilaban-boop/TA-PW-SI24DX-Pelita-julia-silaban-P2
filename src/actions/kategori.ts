"use server";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { slugify } from "@/lib/utils";

export async function createCategory(fd: FormData) {
  await requireAdmin();
  const name = String(fd.get("name") ?? "").trim();
  if (!name) return;
  const slug = slugify(String(fd.get("slug") || name));
  const status = fd.get("status") === "PUBLISHED" ? "PUBLISHED" : "DRAFT";
  const description = String(fd.get("description") ?? "").trim() || null;
  try {
    await prisma.category.create({ data: { name, slug, description, status } });
  } catch {
    /* nama atau slug sudah dipakai */
  }
  revalidatePath("/admin/kategori");
}
export async function deleteCategory(fd: FormData) {
  await requireAdmin();
  const id = String(fd.get("id"));
  if ((await prisma.wasteType.count({ where: { categoryId: id } })) > 0) return;
  await prisma.category.delete({ where: { id } });
  revalidatePath("/admin/kategori");
}
