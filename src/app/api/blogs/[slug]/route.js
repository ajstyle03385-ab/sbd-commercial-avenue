import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/mongodb";
import Blog from "@/models/Blog";

export async function GET(request, { params }) {
  try {
    await connectToDatabase();

    const { slug } = await params;

    if (!slug) {
      return NextResponse.json(
        { status: "fail", message: "Slug is required" },
        { status: 400 }
      );
    }

    // Atomically increment views count and fetch post
    const blog = await Blog.findOneAndUpdate(
      { slug },
      { $inc: { views: 1 } },
      { new: true }
    );

    if (!blog) {
      return NextResponse.json(
        { status: "fail", message: "Blog article not found" },
        { status: 404 }
      );
    }

    // Also fetch 3 related blogs from same category
    const related = await Blog.find({
      category: blog.category,
      _id: { $ne: blog._id },
      status: "Published",
    })
      .limit(3)
      .select("title slug excerpt coverImage category readTime publishedAt");

    return NextResponse.json({
      status: "success",
      data: blog,
      related,
    });
  } catch (error) {
    console.error("GET /api/blogs/[slug] error:", error);
    return NextResponse.json(
      { status: "error", message: "Failed to fetch blog post", error: error.message },
      { status: 500 }
    );
  }
}
