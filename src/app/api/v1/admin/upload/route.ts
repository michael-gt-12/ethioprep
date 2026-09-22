import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { UploadService } from "@/lib/services/upload.service";

export async function POST(request: NextRequest) {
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
    const { imageBase64 } = body;

    if (!imageBase64 || typeof imageBase64 !== "string") {
      return NextResponse.json(
        { success: false, error: "VALIDATION_ERROR", message: "imageBase64 string is required" },
        { status: 400 }
      );
    }

    // Check size (< 5MB)
    const approximateSizeInBytes = (imageBase64.length * 3) / 4;
    if (approximateSizeInBytes > 5 * 1024 * 1024) {
      return NextResponse.json(
        { success: false, error: "UPLOAD_TOO_LARGE", message: "Image must be under 5MB" },
        { status: 413 }
      );
    }

    const uploadResult = await UploadService.uploadImage(imageBase64);

    return NextResponse.json({
      success: true,
      data: uploadResult,
    });
  } catch (error: any) {
    console.error("POST /api/v1/admin/upload error:", error);
    return NextResponse.json(
      {
        success: false,
        error: "INTERNAL_SERVER_ERROR",
        message: error.message || "Failed to upload image",
      },
      { status: 500 }
    );
  }
}
