import React from "react";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { QuestionForm } from "@/components/admin/QuestionForm";

export default async function EditQuestionPage({
  params,
}: {
  params: { id: string };
}) {
  const [question, topics] = await Promise.all([
    db.question.findUnique({
      where: { id: params.id },
      include: { topic: true },
    }),
    db.topic.findMany({
      include: { subject: true },
      orderBy: { subject: { name: "asc" } },
    }),
  ]);

  if (!question) {
    notFound();
  }

  const formattedTopics = topics.map((t) => ({
    id: t.id,
    name: t.name,
    subjectName: t.subject.name,
  }));

  const initialData = {
    id: question.id,
    topicId: question.topicId,
    year: question.year,
    stem: question.stem,
    optionA: question.optionA,
    optionB: question.optionB,
    optionC: question.optionC,
    optionD: question.optionD,
    correctOption: question.correctOption as "a" | "b" | "c" | "d",
    explanation: question.explanation,
    difficulty: question.difficulty as "easy" | "medium" | "hard",
    imageUrl: question.imageUrl,
  };

  return (
    <div className="space-y-6">
      <QuestionForm
        topics={formattedTopics}
        initialData={initialData}
        isEditMode={true}
      />
    </div>
  );
}
