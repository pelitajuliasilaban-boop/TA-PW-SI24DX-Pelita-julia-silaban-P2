import Section from "@/components/public/Section";
export default function Tentang() {
  return (
    <div>
      <h1 className="font-heading text-3xl font-bold text-forest">Tentang EcoSort</h1>
      <p className="mt-2 text-gray-700">EcoSort adalah website edukasi pemilahan dan pengelolaan sampah.</p>
      <Section title="Latar belakang" text="Kurangnya pengetahuan masyarakat tentang jenis sampah dan cara memilahnya membuat pengelolaan sampah belum optimal." />
      <Section title="Tujuan" text={"Memberikan edukasi tentang jenis dan kategori sampah.\nMembantu masyarakat memilah sampah.\nMenyediakan informasi pengelolaan dan daur ulang."} />
      <Section title="Visi" text="Menjadi platform edukasi digital yang membantu masyarakat memahami pemilahan dan pengelolaan sampah secara mudah, menarik, dan praktis." />
    </div>
  );
}
