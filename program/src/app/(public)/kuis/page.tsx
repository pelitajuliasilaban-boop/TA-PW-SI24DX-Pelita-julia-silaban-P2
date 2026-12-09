import { prisma } from "@/lib/prisma";
import Quiz from "@/components/public/Quiz";
export default async function Kuis() {
  const quiz = await prisma.quiz.findFirst({
    where: { status: "PUBLISHED" },
    orderBy: { createdAt: "asc" },
    include: { questions: { orderBy: { orderNumber: "asc" }, include: { options: { orderBy: { orderNumber: "asc" }, select: { id: true, optionText: true } } } } },
  });
  return (
    <div>
      <h1 className="font-heading text-3xl font-bold text-forest">Kuis Edukasi</h1>
      {quiz && quiz.questions.length > 0 ? (
        <div className="mt-6"><Quiz quizId={quiz.id} title={quiz.title} questions={quiz.questions} /></div>
      ) : (
        <p className="mt-4 text-gray-500">Belum ada kuis yang dipublikasikan.</p>
      )}
    </div>
  );
}
