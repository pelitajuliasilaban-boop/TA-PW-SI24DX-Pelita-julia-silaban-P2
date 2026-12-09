export default function Section({ title, text, warn }: { title: string; text?: string | null; warn?: boolean }) {
  if (!text) return null;
  return (
    <section className={`mt-6 rounded-2xl p-5 ${warn ? "border border-red-300 bg-red-50" : "bg-white"}`}>
      <h2 className={`font-heading text-lg font-semibold ${warn ? "text-red-700" : "text-forest"}`}>{title}</h2>
      <p className="mt-2 whitespace-pre-line text-gray-700">{text}</p>
    </section>
  );
}
