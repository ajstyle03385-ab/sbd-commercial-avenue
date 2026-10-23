import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";

export async function POST() {
  try {
    // Purge Next.js Full Route & Data Cache across the entire application layout and key routes
    revalidatePath("/", "layout");
    revalidatePath("/");
    revalidatePath("/apartments");
    revalidatePath("/blogs");
    revalidatePath("/sitemap.xml");

    return NextResponse.json(
      {
        status: "success",
        message: "Server route cache, static pages, and CMS cache cleared successfully.",
        clearedAt: new Date().toISOString(),
      },
      {
        status: 200,
        headers: {
          "Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate",
          Pragma: "no-cache",
          Expires: "0",
        },
      }
    );
  } catch (error) {
    console.error("Error clearing cache:", error);
    return NextResponse.json(
      {
        status: "error",
        message: "Failed to clear server cache",
      },
      { status: 500 }
    );
  }
}
