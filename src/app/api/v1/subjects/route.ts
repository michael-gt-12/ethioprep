import { NextRequest, NextResponse } from "next/server";
import { QuestionService } from "@/lib/services/question.service";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const stream = searchParams.get("stream") || undefined;

    const subjects = await QuestionService.getSubjects(stream);

    return NextResponse.json({
      success: true,
      data: subjects,
    });
  } catch (error: any) {
    console.error("GET /api/v1/subjects error:", error);
    return NextResponse.json(
      { success: false, error: "INTERNAL_SERVER_ERROR", message: "Failed to fetch subjects" },
      { status: 500 }
    );
  }
}
