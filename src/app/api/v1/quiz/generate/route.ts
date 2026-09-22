import { NextRequest, NextResponse } from "next/server";
import { QuestionService } from "@/lib/services/question.service";
import { generateQuizSchema } from "@/lib/validations/quiz.schema";
import crypto from "crypto";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const subjectId = searchParams.get("subjectId") || undefined;
    const topicId = searchParams.get("topicId") || undefined;
    const countParam = searchParams.get("count") || "10";
    const difficultyParam = searchParams.get("difficulty") || undefined;

    const count = parseInt(countParam, 10) || 10;
    const difficulty = ["easy", "medium", "hard"].includes(difficultyParam || "")
      ? difficultyParam
      : undefined;

    const quizData = await QuestionService.generateQuiz({
      subjectId,
      topicId,
      count,
      difficulty,
    });

    if (quizData.questions.length === 0) {
      return NextResponse.json(
        {
          success: false,
          error: "NO_QUESTIONS_AVAILABLE",
          message: "No active questions found for the selected criteria",
          data: { availableCount: 0 },
        },
        { status: 422 }
      );
    }

    const sessionId = crypto.randomUUID();

    return NextResponse.json({
      success: true,
      data: {
        sessionId,
        subjectId,
        topicId,
        questions: quizData.questions,
        totalAvailable: quizData.totalAvailable,
      },
    });
  } catch (error: any) {
    console.error("GET /api/v1/quiz/generate error:", error);
    return NextResponse.json(
      { success: false, error: "INTERNAL_SERVER_ERROR", message: "Failed to generate quiz" },
      { status: 500 }
    );
  }
}
