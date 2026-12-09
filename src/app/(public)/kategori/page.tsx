import { prisma } from "@/lib/prisma";
import Card from "@/components/public/Card";
export default async function Kategori() {
  const items = await prisma.category.findMany({ where: { status: "PUBLISHED" }, orderBy: { name: "asc" } });
  return (
    <div>
      <h1 className="font-heading text-3xl font-bold text-forest">Kategori Sampah</h1>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">{items.map((c) => <Card key={c.id} href={`/kategori/${c.slug}`} title={c.name} text={c.description} />)}</div>
    </div>
  );
}
