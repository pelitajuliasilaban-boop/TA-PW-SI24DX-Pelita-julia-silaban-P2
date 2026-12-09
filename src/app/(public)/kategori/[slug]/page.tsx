import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import Card from "@/components/public/Card";
export default async function DetailKategori({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const cat = await prisma.category.findFirst({ where: { slug, status: "PUBLISHED" }, include: { wasteTypes: { where: { status: "PUBLISHED" }, orderBy: { name: "asc" } } } });
  if (!cat) notFound();
  return (
    <div>
      <p className="text-sm text-gray-500"><Link href="/kategori" className="hover:underline">Kategori</Link> / {cat.name}</p>
      <h1 className="mt-2 font-heading text-3xl font-bold text-forest">{cat.name}</h1>
      <p className="mt-2 text-gray-700">{cat.description}</p>
      <h2 className="mt-8 font-heading text-xl font-semibold text-forest">Jenis sampah</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {cat.wasteTypes.map((w) => <Card key={w.id} href={`/sampah/${w.slug}`} title={w.name} text={w.description} />)}
        {cat.wasteTypes.length === 0 && <p className="text-gray-500">Belum ada jenis sampah pada kategori ini.</p>}
      </div>
    </div>
  );
}
