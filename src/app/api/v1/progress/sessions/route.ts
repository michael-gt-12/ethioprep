import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { ProgressService } from "@/lib/services/progress.service";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    const userId = (session?.user as any)?.id;

    if (!userId) {
      return NextResponse.json(
        { success: false, error: "AUTH_REQUIRED", message: "Authentication required" },
        { status: 401 }
      );
    }

    const { searchParams } = new URL(request.url);
    const limitParam = searchParams.get("limit") || "10";
    const limit = parseInt(limitParam, 10) || 10;

    const sessions = await ProgressService.getRecentSessions(userId, limit);

    return NextResponse.json({
      success: true,
      data: sessions,
    });
  } catch (error: any) {
    console.error("GET /api/v1/progress/sessions error:", error);
    return NextResponse.json(
      { success: false, error: "INTERNAL_SERVER_ERROR", message: "Failed to fetch quiz sessions" },
      { status: 500 }
    );
  }
}
