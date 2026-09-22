import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { QuestionService } from "@/lib/services/question.service";
import { createQuestionSchema } from "@/lib/validations/question.schema";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    const role = (session?.user as any)?.role;

    if (!session || (role !== "admin" && role !== "teacher")) {
      return NextResponse.json(
        { success: false, error: "AUTH_FORBIDDEN", message: "Admin or Teacher role required" },
        { status: 403 }
      );
    }

    const { searchParams } = new URL(request.url);
    const subjectId = searchParams.get("subjectId") || undefined;
    const topicId = searchParams.get("topicId") || undefined;
    const difficulty = searchParams.get("difficulty") || undefined;
    const search = searchParams.get("search") || undefined;
    const page = parseInt(searchParams.get("page") || "1", 10);
    const limit = parseInt(searchParams.get("limit") || "15", 10);

    const data = await QuestionService.getAdminQuestions({
      subjectId,
      topicId,
      difficulty,
      search,
      page,
      limit,
    });

    return NextResponse.json({
      success: true,
      data,
    });
  } catch (error: any) {
    console.error("GET /api/v1/admin/questions error:", error);
    return NextResponse.json(
      { success: false, error: "INTERNAL_SERVER_ERROR", message: "Failed to list questions" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    const role = (session?.user as any)?.role;
    const userId = (session?.user as any)?.id;

    if (!session || (role !== "admin" && role !== "teacher")) {
      return NextResponse.json(
        { success: false, error: "AUTH_FORBIDDEN", message: "Admin or Teacher role required" },
        { status: 403 }
      );
    }

    const body = await request.json();
    const parseResult = createQuestionSchema.safeParse(body);

    if (!parseResult.success) {
      return NextResponse.json(
        {
          success: false,
          error: "VALIDATION_ERROR",
          message: "Invalid question data",
          details: parseResult.error.flatten(),
        },
        { status: 400 }
      );
    }

    const question = await QuestionService.createQuestion(parseResult.data, userId);

    return NextResponse.json({
      success: true,
      data: question,
    });
  } catch (error: any) {
    console.error("POST /api/v1/admin/questions error:", error);
    return NextResponse.json(
      { success: false, error: "INTERNAL_SERVER_ERROR", message: "Failed to create question" },
      { status: 500 }
    );
  }
}
