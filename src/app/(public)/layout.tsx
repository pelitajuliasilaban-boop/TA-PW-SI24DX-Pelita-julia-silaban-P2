import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
export const dynamic = "force-dynamic";
export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (<><Navbar /><main className="mx-auto max-w-5xl px-5 py-10">{children}</main><Footer /></>);
}
