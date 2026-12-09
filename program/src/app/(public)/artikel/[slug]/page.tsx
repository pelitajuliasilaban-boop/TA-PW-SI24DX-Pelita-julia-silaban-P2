import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import Section from "@/components/public/Section";
import { formatDate } from "@/lib/utils";
export default async function DetailArtikel({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = await prisma.article.findFirst({ where: { slug, status: "PUBLISHED" } });
  if (!a) notFound();
  return (
    <div>
      <p className="text-sm text-gray-500"><Link href="/artikel" className="hover:underline">Artikel</Link> / {a.title}</p>
      <h1 className="mt-2 font-heading text-3xl font-bold text-forest">{a.title}</h1>
      <p className="mt-1 text-sm text-gray-500">{formatDate(a.publishedAt)}</p>
      <Section title="Isi artikel" text={a.content} />
      <Section title="Sumber" text={a.sourceReference} />
    </div>
  );
}
