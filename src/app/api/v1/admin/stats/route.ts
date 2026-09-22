import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { db } from "@/lib/db";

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

    const [totalUsers, totalQuestions, totalAttempts, correctAttempts, subjects] =
      await Promise.all([
        db.user.count(),
        db.question.count({ where: { isActive: true } }),
        db.attempt.count(),
        db.attempt.count({ where: { isCorrect: true } }),
        db.subject.findMany({
          select: {
            id: true,
            name: true,
            _count: { select: { topics: true } },
          },
        }),
      ]);

    const overallAccuracy =
      totalAttempts > 0 ? Math.round((correctAttempts / totalAttempts) * 100) : 0;

    return NextResponse.json({
      success: true,
      data: {
        totalUsers,
        totalQuestions,
        totalAttempts,
        overallAccuracy,
        subjectsCount: subjects.length,
        subjects,
      },
    });
  } catch (error: any) {
    console.error("GET /api/v1/admin/stats error:", error);
    return NextResponse.json(
      { success: false, error: "INTERNAL_SERVER_ERROR", message: "Failed to fetch platform stats" },
      { status: 500 }
    );
  }
}
