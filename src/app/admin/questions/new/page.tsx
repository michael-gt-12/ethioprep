import React from "react";
import { db } from "@/lib/db";
import { QuestionForm } from "@/components/admin/QuestionForm";

export default async function NewQuestionPage() {
  const topics = await db.topic.findMany({
    include: {
      subject: true,
    },
    orderBy: {
      subject: { name: "asc" },
    },
  });

  const formattedTopics = topics.map((t) => ({
    id: t.id,
    name: t.name,
    subjectName: t.subject.name,
  }));

  return (
    <div className="space-y-6">
      <QuestionForm topics={formattedTopics} isEditMode={false} />
    </div>
  );
}
