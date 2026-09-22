import { NextRequest, NextResponse } from "next/server";
import { QuestionService } from "@/lib/services/question.service";

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const subject = await QuestionService.getSubjectById(params.id);

    if (!subject) {
      return NextResponse.json(
        { success: false, error: "SUBJECT_NOT_FOUND", message: "Subject not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: subject,
    });
  } catch (error: any) {
    console.error("GET /api/v1/subjects/[id] error:", error);
    return NextResponse.json(
      { success: false, error: "INTERNAL_SERVER_ERROR", message: "Failed to fetch subject" },
      { status: 500 }
    );
  }
}
