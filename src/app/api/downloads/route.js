import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/mongodb";
import Download from "@/models/Download";

export async function POST(request) {
  try {
    await connectToDatabase();
    const body = await request.json();
    const { docName, docType } = body;

    const ip = request.headers.get("x-forwarded-for") || "127.0.0.1";
    const userAgent = request.headers.get("user-agent") || "";

    const downloadRecord = await Download.create({
      docName: docName || "SBD-FLOOR-PLAN_compressed.pdf",
      docType: docType || "Floor Plans Blueprints",
      ipAddress: ip,
      userAgent: userAgent,
    });

    return NextResponse.json(
      {
        status: "success",
        message: "Download event logged in MongoDB",
        data: downloadRecord,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("API /api/downloads error:", error);
    return NextResponse.json(
      {
        status: "error",
        message: "Failed to log download",
        error: error.message,
      },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    await connectToDatabase();
    const downloads = await Download.find().sort({ createdAt: -1 }).limit(100);

    return NextResponse.json({
      status: "success",
      count: downloads.length,
      data: downloads,
    });
  } catch (error) {
    return NextResponse.json(
      {
        status: "error",
        message: "Failed to fetch download analytics",
        error: error.message,
      },
      { status: 500 }
    );
  }
}
