import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET() {
  try {
    const startTime = Date.now();
    // Quick DB ping
    const questionCount = await db.question.count();
    const durationMs = Date.now() - startTime;

    return NextResponse.json({
      status: "healthy",
      timestamp: new Date().toISOString(),
      database: {
        connected: true,
        latencyMs: durationMs,
        activeQuestions: questionCount,
      },
      environment: process.env.NODE_ENV || "development",
      version: "1.0.0",
    });
  } catch (error: any) {
    return NextResponse.json(
      {
        status: "unhealthy",
        error: error.message || "Database connection failed",
        timestamp: new Date().toISOString(),
      },
      { status: 503 }
    );
  }
}
