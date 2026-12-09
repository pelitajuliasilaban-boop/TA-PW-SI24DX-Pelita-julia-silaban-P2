import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { logout } from "@/actions/auth";
export const dynamic = "force-dynamic";
const menu = [["Dashboard", "/admin/dashboard"], ["Kategori Sampah", "/admin/kategori"], ["Jenis Sampah", "/admin/jenis-sampah"], ["Artikel", "/admin/artikel"], ["Tips Daur Ulang", "/admin/tips"], ["Kuis", "/admin/kuis"]];
export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const user = await requireAdmin();
  return (
    <div className="flex min-h-screen">
      <aside className="w-56 shrink-0 bg-forest p-5 text-white">
        <p className="font-heading text-xl font-bold">EcoSort Admin</p>
        <p className="mt-1 text-xs text-white/70">{user.name}</p>
        <nav className="mt-6 space-y-2 text-sm">
          {menu.map(([l, h]) => <Link key={h} href={h} className="block hover:text-leaf">{l}</Link>)}
        </nav>
        <form action={logout} className="mt-8"><button className="text-sm underline">Logout</button></form>
      </aside>
      <main className="flex-1 p-8">{children}</main>
    </div>
  );
}
