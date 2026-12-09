import { prisma } from "@/lib/prisma";
import { createCategory, deleteCategory } from "@/actions/kategori";
export default async function KelolaKategori() {
  const items = await prisma.category.findMany({ orderBy: { name: "asc" }, include: { _count: { select: { wasteTypes: true } } } });
  return (
    <div>
      <h1 className="font-heading text-3xl font-bold text-forest">Kelola Kategori</h1>
      <form action={createCategory} className="mt-6 grid max-w-xl gap-3 rounded-2xl bg-white p-5">
        <input name="name" placeholder="Nama kategori" required className="rounded border p-2" />
        <input name="slug" placeholder="Slug (opsional)" className="rounded border p-2" />
        <textarea name="description" placeholder="Deskripsi" className="rounded border p-2" />
        <select name="status" className="rounded border p-2"><option value="DRAFT">Draft</option><option value="PUBLISHED">Published</option></select>
        <button className="rounded-full bg-forest py-2 text-white">Tambah kategori</button>
      </form>
      <table className="mt-8 w-full overflow-hidden rounded-2xl bg-white text-left text-sm">
        <thead className="bg-forest/10"><tr><th className="p-3">Nama</th><th>Slug</th><th>Status</th><th>Jenis</th><th></th></tr></thead>
        <tbody>
          {items.map((c) => (
            <tr key={c.id} className="border-t">
              <td className="p-3">{c.name}</td><td>{c.slug}</td><td>{c.status}</td><td>{c._count.wasteTypes}</td>
              <td><form action={deleteCategory}><input type="hidden" name="id" value={c.id} /><button disabled={c._count.wasteTypes > 0} className="text-red-600 disabled:text-gray-400">Hapus</button></form></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
