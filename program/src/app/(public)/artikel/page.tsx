import { prisma } from "@/lib/prisma";
import Card from "@/components/public/Card";
import { formatDate } from "@/lib/utils";
export default async function Artikel() {
  const items = await prisma.article.findMany({ where: { status: "PUBLISHED" }, orderBy: { publishedAt: "desc" } });
  return (
    <div>
      <h1 className="font-heading text-3xl font-bold text-forest">Artikel</h1>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">{items.map((a) => <Card key={a.id} href={`/artikel/${a.slug}`} title={a.title} text={a.excerpt} meta={formatDate(a.publishedAt)} />)}</div>
    </div>
  );
}
