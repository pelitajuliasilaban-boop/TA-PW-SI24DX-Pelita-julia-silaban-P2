import { prisma } from "@/lib/prisma";
export default async function Dashboard() {
  const [c, w, a, t, q] = await Promise.all([prisma.category.count(), prisma.wasteType.count(), prisma.article.count(), prisma.recyclingTip.count(), prisma.quiz.count()]);
  const stats = [["Kategori", c], ["Jenis sampah", w], ["Artikel", a], ["Tips", t], ["Kuis", q]];
  return (
    <div>
      <h1 className="font-heading text-3xl font-bold text-forest">Dashboard</h1>
      <div className="mt-6 grid gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {stats.map(([l, n]) => (<div key={l as string} className="rounded-2xl bg-white p-5"><p className="text-3xl font-bold text-forest">{n}</p><p className="text-sm text-gray-600">{l}</p></div>))}
      </div>
    </div>
  );
}
