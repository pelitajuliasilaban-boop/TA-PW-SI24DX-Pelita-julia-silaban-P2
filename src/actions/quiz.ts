"use server";
import { prisma } from "@/lib/prisma";

export async function submitQuiz(quizId: string, answers: Record<string, string>) {
  const qs = await prisma.quizQuestion.findMany({
    where: { quizId, quiz: { status: "PUBLISHED" } },
    include: { options: true },
    orderBy: { orderNumber: "asc" },
  });
  let correct = 0;
  const review = qs.map((q) => {
    const right = q.options.find((o) => o.isCorrect);
    const ok = right?.id === answers[q.id];
    if (ok) correct++;
    return { id: q.id, question: q.questionText, ok, correctText: right?.optionText ?? "", explanation: q.explanation };
  });
  const total = qs.length;
  return { correct, total, score: total ? Math.round((correct / total) * 100) : 0, review };
}
