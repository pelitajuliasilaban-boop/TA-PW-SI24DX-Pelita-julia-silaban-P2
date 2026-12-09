import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
const prisma = new PrismaClient();
async function main() {
  await prisma.user.upsert({
    where: { email: "admin@ecosort.id" },
    update: {},
    create: { name: "Admin EcoSort", email: "admin@ecosort.id", passwordHash: await bcrypt.hash("Admin123!", 10) },
  });
  const cats = [
    ["Organik", "organik", "Sampah yang berasal dari makhluk hidup dan mudah terurai."],
    ["Anorganik", "anorganik", "Sampah yang sulit terurai, banyak yang dapat didaur ulang."],
    ["B3", "b3", "Sampah bahan berbahaya dan beracun yang perlu penanganan khusus."],
    ["Residu", "residu", "Sampah yang tidak dapat didaur ulang maupun diolah lagi."],
  ];
  for (const [name, slug, description] of cats)
    await prisma.category.upsert({ where: { slug }, update: {}, create: { name, slug, description, status: "PUBLISHED" } });
  const org = await prisma.category.findUniqueOrThrow({ where: { slug: "organik" } });
  const anorg = await prisma.category.findUniqueOrThrow({ where: { slug: "anorganik" } });
  const b3 = await prisma.category.findUniqueOrThrow({ where: { slug: "b3" } });
  const types = [
    { categoryId: org.id, name: "Sisa Makanan", slug: "sisa-makanan", description: "Sisa nasi, sayur, dan buah.", sortingGuide: "Pisahkan dari plastik dan kemasan.", handlingGuide: "Simpan dalam wadah tertutup agar tidak berbau.", recyclingGuide: "Dapat diolah menjadi kompos." },
    { categoryId: anorg.id, name: "Botol Plastik PET", slug: "botol-plastik-pet", description: "Botol minuman berbahan PET.", sortingGuide: "Kosongkan, bilas, dan keringkan.", handlingGuide: "Pipihkan agar hemat tempat.", recyclingGuide: "Dapat disetor ke bank sampah atau pengrajin." },
    { categoryId: b3.id, name: "Baterai Bekas", slug: "baterai-bekas", description: "Baterai habis pakai.", sortingGuide: "Kumpulkan terpisah dari sampah lain.", handlingGuide: "Simpan dalam wadah tertutup, jauh dari air dan panas.", safetyNotes: "Jangan dibakar atau dibongkar.", sourceReference: "Verifikasi ke ketentuan pengelolaan B3 daerah setempat." },
  ];
  for (const t of types) await prisma.wasteType.upsert({ where: { slug: t.slug }, update: {}, create: { ...t, status: "PUBLISHED" } });
  await prisma.recyclingTip.upsert({
    where: { slug: "pot-dari-botol-plastik" }, update: {},
    create: { title: "Pot Tanaman dari Botol Plastik", slug: "pot-dari-botol-plastik", excerpt: "Ubah botol bekas menjadi pot sederhana.", content: "Botol plastik bekas dapat dimanfaatkan kembali sebagai pot tanaman kecil.", materials: "Botol plastik bekas\nGunting\nTanah dan bibit", steps: "Bersihkan botol.\nPotong bagian atas.\nLubangi dasar untuk drainase.\nIsi tanah dan tanam bibit.", safetyNotes: "Hati-hati saat menggunakan gunting.", status: "PUBLISHED", publishedAt: new Date() },
  });
  await prisma.article.upsert({
    where: { slug: "mengapa-memilah-sampah-penting" }, update: {},
    create: { title: "Mengapa Memilah Sampah Itu Penting", slug: "mengapa-memilah-sampah-penting", excerpt: "Pemilahan dari rumah mempermudah pengolahan.", content: "Sampah yang sudah dipilah dari sumbernya lebih mudah didaur ulang dan mengurangi beban tempat pembuangan akhir.", status: "PUBLISHED", publishedAt: new Date() },
  });
  if ((await prisma.quiz.count()) === 0) {
    const mk = (q: string, ex: string, opts: [string, boolean][]) => ({ questionText: q, explanation: ex, orderNumber: 0, options: { create: opts.map(([optionText, isCorrect], i) => ({ optionText, isCorrect, orderNumber: i + 1 })) } });
    const qs = [
      mk("Sisa makanan termasuk kategori apa?", "Sisa makanan berasal dari makhluk hidup dan mudah terurai.", [["Organik", true], ["Anorganik", false], ["B3", false]]),
      mk("Baterai bekas termasuk kategori apa?", "Baterai mengandung bahan berbahaya sehingga termasuk B3.", [["Organik", false], ["B3", true], ["Residu", false]]),
      mk("Apa yang sebaiknya dilakukan pada botol plastik sebelum disetor?", "Botol yang bersih lebih mudah didaur ulang.", [["Dibakar", false], ["Dibilas dan dikeringkan", true], ["Dicampur sisa makanan", false]]),
    ].map((q, i) => ({ ...q, orderNumber: i + 1 }));
    await prisma.quiz.create({ data: { title: "Kuis Dasar Pemilahan Sampah", description: "Uji pemahamanmu tentang jenis sampah.", status: "PUBLISHED", questions: { create: qs } } });
  }
}
main().finally(() => prisma.$disconnect());
