import { prisma } from "@/lib/prisma";
import Card from "@/components/public/Card";
export default async function Tips() {
  const items = await prisma.recyclingTip.findMany({ where: { status: "PUBLISHED" }, orderBy: { publishedAt: "desc" } });
  return (
    <div>
      <h1 className="font-heading text-3xl font-bold text-forest">Tips Daur Ulang</h1>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">{items.map((t) => <Card key={t.id} href={`/tips/${t.slug}`} title={t.title} text={t.excerpt} />)}</div>
    </div>
  );
}
