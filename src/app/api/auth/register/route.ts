import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { db } from "@/lib/db";
import { z } from "zod";

const registerSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  stream: z.enum(["science", "social", "undecided"]).default("science"),
  school: z.string().optional(),
  grade: z.coerce.number().min(11).max(12).default(12),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parseResult = registerSchema.safeParse(body);

    if (!parseResult.success) {
      return NextResponse.json(
        {
          success: false,
          error: "VALIDATION_ERROR",
          message: "Invalid registration fields",
          details: parseResult.error.flatten(),
        },
        { status: 400 }
      );
    }

    const { name, email, password, stream, school, grade } = parseResult.data;
    const cleanEmail = email.toLowerCase().trim();

    // Check duplicate
    const existing = await db.user.findUnique({
      where: { email: cleanEmail },
    });

    if (existing) {
      return NextResponse.json(
        { success: false, error: "USER_EXISTS", message: "An account with this email already exists" },
        { status: 409 }
      );
    }

    const passwordHash = await bcrypt.hash(password, 10);

    const user = await db.user.create({
      data: {
        name,
        email: cleanEmail,
        passwordHash,
        stream,
        school: school || null,
        grade,
        role: "student",
      },
    });

    return NextResponse.json({
      success: true,
      data: {
        id: user.id,
        name: user.name,
        email: user.email,
        stream: user.stream,
        role: user.role,
      },
    });
  } catch (error: any) {
    console.error("POST /api/auth/register error:", error);
    return NextResponse.json(
      { success: false, error: "INTERNAL_SERVER_ERROR", message: "Failed to register account" },
      { status: 500 }
    );
  }
}
