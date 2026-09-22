import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { QuestionService } from "@/lib/services/question.service";
import { updateQuestionSchema } from "@/lib/validations/question.schema";

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions);
    const role = (session?.user as any)?.role;

    if (!session || (role !== "admin" && role !== "teacher")) {
      return NextResponse.json(
        { success: false, error: "AUTH_FORBIDDEN", message: "Admin or Teacher role required" },
        { status: 403 }
      );
    }

    const body = await request.json();
    const parseResult = updateQuestionSchema.safeParse(body);

    if (!parseResult.success) {
      return NextResponse.json(
        {
          success: false,
          error: "VALIDATION_ERROR",
          message: "Invalid update data",
          details: parseResult.error.flatten(),
        },
        { status: 400 }
      );
    }

    const updated = await QuestionService.updateQuestion(params.id, parseResult.data);

    return NextResponse.json({
      success: true,
      data: updated,
    });
  } catch (error: any) {
    console.error("PUT /api/v1/admin/questions/[id] error:", error);
    return NextResponse.json(
      { success: false, error: "INTERNAL_SERVER_ERROR", message: "Failed to update question" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions);
    const role = (session?.user as any)?.role;

    if (!session || (role !== "admin" && role !== "teacher")) {
      return NextResponse.json(
        { success: false, error: "AUTH_FORBIDDEN", message: "Admin or Teacher role required" },
        { status: 403 }
      );
    }

    await QuestionService.softDeleteQuestion(params.id);

    return NextResponse.json({
      success: true,
      message: "Question successfully deactivated (soft-deleted)",
    });
  } catch (error: any) {
    console.error("DELETE /api/v1/admin/questions/[id] error:", error);
    return NextResponse.json(
      { success: false, error: "INTERNAL_SERVER_ERROR", message: "Failed to delete question" },
      { status: 500 }
    );
  }
}
