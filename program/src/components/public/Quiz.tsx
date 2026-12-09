"use client";
import { useState, useTransition } from "react";
import Link from "next/link";
import { submitQuiz } from "@/actions/quiz";

type Q = { id: string; questionText: string; options: { id: string; optionText: string }[] };
type Result = Awaited<ReturnType<typeof submitQuiz>>;

export default function Quiz({ quizId, title, questions }: { quizId: string; title: string; questions: Q[] }) {
  const [started, setStarted] = useState(false);
  const [i, setI] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [result, setResult] = useState<Result | null>(null);
  const [pending, start] = useTransition();
  const q = questions[i];

  function reset() { setStarted(false); setI(0); setAnswers({}); setResult(null); }

  if (result)
    return (
      <div className="rounded-2xl bg-white p-6">
        <h2 className="font-heading text-2xl font-semibold text-forest">Hasil kuis</h2>
        <p className="mt-2 text-gray-700">Benar {result.correct}, salah {result.total - result.correct}. Nilai akhir: <strong>{result.score}</strong></p>
        <ul className="mt-4 space-y-3 text-sm">
          {result.review.map((r) => (
            <li key={r.id} className="rounded-lg border p-3">
              <p className="font-medium">{r.question}</p>
              <p className={r.ok ? "text-green-700" : "text-red-700"}>{r.ok ? "Benar" : `Salah. Jawaban yang tepat: ${r.correctText}`}</p>
              {r.explanation && <p className="text-gray-600">{r.explanation}</p>}
            </li>
          ))}
        </ul>
        <div className="mt-6 flex gap-3">
          <button onClick={reset} className="rounded-full bg-leaf px-5 py-2 font-medium text-forest">Ulangi</button>
          <Link href="/" className="rounded-full border px-5 py-2">Kembali ke beranda</Link>
        </div>
      </div>
    );

  if (!started)
    return (
      <div className="rounded-2xl bg-white p-6">
        <p className="text-gray-700">Pilih satu jawaban untuk setiap pertanyaan. Nilai ditampilkan setelah kuis selesai.</p>
        <button onClick={() => setStarted(true)} className="mt-4 rounded-full bg-forest px-6 py-3 text-white">Mulai kuis</button>
      </div>
    );

  const last = i === questions.length - 1;
  return (
    <div className="rounded-2xl bg-white p-6">
      <p className="text-sm text-gray-500">{title} · Soal {i + 1} dari {questions.length}</p>
      <h2 className="mt-2 font-heading text-xl font-semibold text-forest">{q.questionText}</h2>
      <div className="mt-4 space-y-2">
        {q.options.map((o) => (
          <label key={o.id} className={`flex cursor-pointer items-center gap-3 rounded-lg border p-3 ${answers[q.id] === o.id ? "border-leaf bg-leaf/10" : ""}`}>
            <input type="radio" name={q.id} checked={answers[q.id] === o.id} onChange={() => setAnswers({ ...answers, [q.id]: o.id })} />
            {o.optionText}
          </label>
        ))}
      </div>
      <button
        disabled={!answers[q.id] || pending}
        onClick={() => (last ? start(async () => setResult(await submitQuiz(quizId, answers))) : setI(i + 1))}
        className="mt-6 rounded-full bg-forest px-6 py-3 text-white disabled:opacity-40"
      >
        {last ? "Selesai" : "Berikutnya"}
      </button>
    </div>
  );
}
