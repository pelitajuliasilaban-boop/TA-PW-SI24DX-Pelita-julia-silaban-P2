import Link from "next/link";
const menu = [["Beranda", "/"], ["Tentang", "/tentang"], ["Kategori Sampah", "/kategori"], ["Tips Daur Ulang", "/tips"], ["Artikel", "/artikel"], ["Kuis", "/kuis"]];
export default function Navbar() {
  return (
    <header className="bg-forest text-white">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-5 py-4">
        <Link href="/" className="font-heading text-xl font-bold">EcoSort</Link>
        <nav className="flex flex-wrap gap-x-5 gap-y-1 text-sm">
          {menu.map(([label, href]) => (<Link key={href} href={href} className="hover:text-leaf">{label}</Link>))}
        </nav>
      </div>
    </header>
  );
}
