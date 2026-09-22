import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { ProgressService } from "@/lib/services/progress.service";
import { submitQuizSchema } from "@/lib/validations/quiz.schema";

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    const userId = (session?.user as any)?.id;

    const body = await request.json();
    const parseResult = submitQuizSchema.safeParse(body);

    if (!parseResult.success) {
      return NextResponse.json(
        {
          success: false,
          error: "VALIDATION_ERROR",
          message: "Invalid submission payload",
          details: parseResult.error.flatten(),
        },
        { status: 400 }
      );
    }

    const { sessionId, answers } = parseResult.data;

    const submissionResult = await ProgressService.submitQuiz({
      userId,
      sessionId,
      answers,
    });

    return NextResponse.json({
      success: true,
      data: submissionResult,
    });
  } catch (error: any) {
    console.error("POST /api/v1/quiz/submit error:", error);
    return NextResponse.json(
      { success: false, error: "INTERNAL_SERVER_ERROR", message: "Failed to grade quiz submission" },
      { status: 500 }
    );
  }
}
