import Link from "next/link";
import { prisma } from "@/lib/prisma";
import Card from "@/components/public/Card";

export default async function Home() {
  const where = { status: "PUBLISHED" as const };
  const [cats, tips, articles] = await Promise.all([
    prisma.category.findMany({ where, orderBy: { name: "asc" } }),
    prisma.recyclingTip.findMany({ where, orderBy: { publishedAt: "desc" }, take: 3 }),
    prisma.article.findMany({ where, orderBy: { publishedAt: "desc" }, take: 3 }),
  ]);
  return (
    <div className="space-y-14">
      <section>
        <h1 className="font-heading text-4xl font-bold text-forest sm:text-5xl">Pilah sampah dari rumah, mulai hari ini.</h1>
        <p className="mt-4 max-w-xl text-gray-700">EcoSort membantu kamu mengenali jenis sampah, cara memilahnya, dan memanfaatkannya kembali.</p>
        <Link href="/kategori" className="mt-6 inline-block rounded-full bg-leaf px-6 py-3 font-medium text-forest">Lihat kategori</Link>
      </section>
      <section>
        <h2 className="font-heading text-2xl font-semibold text-forest">Kategori sampah</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">{cats.map((c) => <Card key={c.id} href={`/kategori/${c.slug}`} title={c.name} text={c.description} />)}</div>
      </section>
      <section>
        <h2 className="font-heading text-2xl font-semibold text-forest">Tips terbaru</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">{tips.map((t) => <Card key={t.id} href={`/tips/${t.slug}`} title={t.title} text={t.excerpt} />)}</div>
      </section>
      <section>
        <h2 className="font-heading text-2xl font-semibold text-forest">Artikel terbaru</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">{articles.map((a) => <Card key={a.id} href={`/artikel/${a.slug}`} title={a.title} text={a.excerpt} />)}</div>
      </section>
      <section className="rounded-2xl bg-forest p-8 text-white">
        <h2 className="font-heading text-2xl font-semibold">Sudah paham memilah sampah?</h2>
        <Link href="/kuis" className="mt-4 inline-block rounded-full bg-leaf px-6 py-3 font-medium text-forest">Coba kuis</Link>
      </section>
    </div>
  );
}
