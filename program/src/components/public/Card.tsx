import Link from "next/link";
export default function Card({ href, title, text, meta }: { href: string; title: string; text?: string | null; meta?: string }) {
  return (
    <Link href={href} className="block rounded-2xl bg-white p-5 shadow-sm transition hover:shadow-md">
      {meta && <p className="text-xs text-gray-500">{meta}</p>}
      <h3 className="font-heading text-lg font-semibold text-forest">{title}</h3>
      {text && <p className="mt-1 text-sm text-gray-600">{text}</p>}
      <span className="mt-3 inline-block text-sm font-medium text-leaf">Baca selengkapnya</span>
    </Link>
  );
}
