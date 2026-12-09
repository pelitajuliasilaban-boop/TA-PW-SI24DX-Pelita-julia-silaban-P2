import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import Section from "@/components/public/Section";
export default async function DetailTips({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const t = await prisma.recyclingTip.findFirst({ where: { slug, status: "PUBLISHED" } });
  if (!t) notFound();
  return (
    <div>
      <p className="text-sm text-gray-500"><Link href="/tips" className="hover:underline">Tips</Link> / {t.title}</p>
      <h1 className="mt-2 font-heading text-3xl font-bold text-forest">{t.title}</h1>
      <p className="mt-2 text-gray-700">{t.excerpt}</p>
      <Section title="Panduan" text={t.content} />
      <Section title="Alat dan bahan" text={t.materials} />
      <Section title="Langkah-langkah" text={t.steps} />
      <Section title="Catatan keselamatan" text={t.safetyNotes} warn />
      <Section title="Referensi" text={t.sourceReference} />
    </div>
  );
}
