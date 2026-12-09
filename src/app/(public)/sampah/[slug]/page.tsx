import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import Section from "@/components/public/Section";
export default async function DetailSampah({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const w = await prisma.wasteType.findFirst({ where: { slug, status: "PUBLISHED", category: { status: "PUBLISHED" } }, include: { category: true } });
  if (!w) notFound();
  return (
    <div>
      <p className="text-sm text-gray-500"><Link href={`/kategori/${w.category.slug}`} className="hover:underline">{w.category.name}</Link> / {w.name}</p>
      <h1 className="mt-2 font-heading text-3xl font-bold text-forest">{w.name}</h1>
      <Section title="Deskripsi" text={w.description} />
      <Section title="Karakteristik" text={w.characteristics} />
      <Section title="Cara memilah" text={w.sortingGuide} />
      <Section title="Cara menangani" text={w.handlingGuide} />
      <Section title="Pemanfaatan dan daur ulang" text={w.recyclingGuide} />
      <Section title="Peringatan" text={w.safetyNotes} warn />
      <Section title="Sumber informasi" text={w.sourceReference} />
    </div>
  );
}
