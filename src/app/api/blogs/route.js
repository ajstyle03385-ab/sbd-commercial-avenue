import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/mongodb";
import Blog from "@/models/Blog";
import { slugify } from "@/lib/auth";

// GET: Retrieve blogs (Public or Admin)
export async function GET(request) {
  try {
    await connectToDatabase();

    const { searchParams } = new URL(request.url);
    const status = searchParams.get("status");
    const category = searchParams.get("category");
    const search = searchParams.get("search");
    const isFeatured = searchParams.get("isFeatured");
    const limit = parseInt(searchParams.get("limit") || "100", 10);
    const isPublic = searchParams.get("public") === "true";

    const query = {};

    if (isPublic) {
      query.status = "Published";
    } else if (status && status !== "All") {
      query.status = status;
    }

    if (category && category !== "All") {
      query.category = category;
    }

    if (isFeatured === "true") {
      query.isFeatured = true;
    }

    if (search && search.trim()) {
      const q = search.trim();
      query.$or = [
        { title: { $regex: q, $options: "i" } },
        { excerpt: { $regex: q, $options: "i" } },
        { tags: { $regex: q, $options: "i" } },
        { category: { $regex: q, $options: "i" } },
        { "author.name": { $regex: q, $options: "i" } },
      ];
    }

    const blogs = await Blog.find(query).sort({ createdAt: -1 }).limit(limit);

    return NextResponse.json({
      status: "success",
      count: blogs.length,
      data: blogs,
    });
  } catch (error) {
    console.error("GET /api/blogs error:", error);
    return NextResponse.json(
      { status: "error", message: "Failed to fetch blogs", error: error.message },
      { status: 500 }
    );
  }
}

// POST: Create a new blog post
export async function POST(request) {
  try {
    await connectToDatabase();

    const body = await request.json();
    const {
      title,
      slug: customSlug,
      excerpt,
      content,
      coverImage,
      coverImageAlt,
      category,
      tags,
      author,
      status,
      isFeatured,
      readTime,
      seo,
      authorUser,
    } = body;

    if (!title || !title.trim()) {
      return NextResponse.json(
        { status: "fail", message: "Blog title is required" },
        { status: 400 }
      );
    }

    if (!content || !content.trim()) {
      return NextResponse.json(
        { status: "fail", message: "Blog content is required" },
        { status: 400 }
      );
    }

    // Generate or validate unique slug
    let generatedSlug = (customSlug ? slugify(customSlug) : slugify(title)) || "sbd-blog-post";

    // Ensure uniqueness
    let existingSlug = await Blog.findOne({ slug: generatedSlug });
    if (existingSlug) {
      generatedSlug = `${generatedSlug}-${Date.now().toString().slice(-4)}`;
    }

    // Auto-calculate read time if not provided
    const plainText = (content || "").replace(/<[^>]*>/g, "");
    const wordCount = plainText.split(/\s+/).filter(Boolean).length;
    const computedReadTime = readTime?.trim() || `${Math.max(1, Math.ceil(wordCount / 200))} min read`;

    // Process tags
    let processedTags = ["Islamabad Real Estate", "SBD Commercial Avenue"];
    if (Array.isArray(tags)) {
      processedTags = tags.map((t) => t.trim()).filter(Boolean);
    } else if (typeof tags === "string") {
      processedTags = tags.split(",").map((t) => t.trim()).filter(Boolean);
    }

    const newBlog = await Blog.create({
      title: title.trim(),
      slug: generatedSlug,
      excerpt: excerpt?.trim() || "",
      content: content.trim(),
      coverImage:
        coverImage?.trim() ||
        "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80",
      coverImageAlt: coverImageAlt?.trim() || title.trim(),
      category: category?.trim() || "Commercial Real Estate",
      tags: processedTags,
      author: {
        name: author?.name?.trim() || "SBD Editorial Team",
        role: author?.role?.trim() || "Property Specialist",
        avatar: author?.avatar?.trim() || "",
      },
      status: status || "Draft",
      isFeatured: !!isFeatured,
      readTime: computedReadTime,
      views: 0,
      seo: {
        metaTitle: seo?.metaTitle?.trim() || title.trim(),
        metaDescription: seo?.metaDescription?.trim() || excerpt?.trim() || "",
        keywords: Array.isArray(seo?.keywords)
          ? seo.keywords
          : typeof seo?.keywords === "string"
          ? seo.keywords.split(",").map((k) => k.trim()).filter(Boolean)
          : [],
      },
      authorUser: authorUser || "admin",
      publishedAt: status === "Published" ? new Date() : null,
    });

    return NextResponse.json(
      {
        status: "success",
        message: "Blog created successfully",
        data: newBlog,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/blogs error:", error);
    return NextResponse.json(
      { status: "error", message: "Failed to create blog", error: error.message },
      { status: 500 }
    );
  }
}

// PATCH: Update existing blog
export async function PATCH(request) {
  try {
    await connectToDatabase();

    const body = await request.json();
    const { id, ...updateData } = body;

    if (!id) {
      return NextResponse.json(
        { status: "fail", message: "Blog ID is required" },
        { status: 400 }
      );
    }

    // If slug is being updated, clean it and verify uniqueness
    if (updateData.slug) {
      const cleanSlug = slugify(updateData.slug);
      const existing = await Blog.findOne({ slug: cleanSlug, _id: { $ne: id } });
      if (existing) {
        return NextResponse.json(
          { status: "fail", message: `Slug "${cleanSlug}" is already used by another blog` },
          { status: 409 }
        );
      }
      updateData.slug = cleanSlug;
    }

    // Process tags if string
    if (typeof updateData.tags === "string") {
      updateData.tags = updateData.tags.split(",").map((t) => t.trim()).filter(Boolean);
    }

    // If status changed to Published and publishedAt is empty, set it
    if (updateData.status === "Published") {
      const current = await Blog.findById(id);
      if (current && !current.publishedAt) {
        updateData.publishedAt = new Date();
      }
    }

    const updatedBlog = await Blog.findByIdAndUpdate(
      id,
      { $set: updateData },
      { new: true }
    );

    if (!updatedBlog) {
      return NextResponse.json(
        { status: "fail", message: "Blog not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      status: "success",
      message: "Blog updated successfully",
      data: updatedBlog,
    });
  } catch (error) {
    console.error("PATCH /api/blogs error:", error);
    return NextResponse.json(
      { status: "error", message: "Failed to update blog", error: error.message },
      { status: 500 }
    );
  }
}

// DELETE: Delete blog
export async function DELETE(request) {
  try {
    await connectToDatabase();

    const { searchParams } = new URL(request.url);
    let id = searchParams.get("id");

    if (!id) {
      try {
        const body = await request.json();
        id = body?.id;
      } catch (e) {
        // body may be empty
      }
    }

    if (!id) {
      return NextResponse.json(
        { status: "fail", message: "Blog ID is required" },
        { status: 400 }
      );
    }

    const deletedBlog = await Blog.findByIdAndDelete(id);

    if (!deletedBlog) {
      return NextResponse.json(
        { status: "fail", message: "Blog not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      status: "success",
      message: "Blog deleted successfully",
      data: deletedBlog,
    });
  } catch (error) {
    console.error("DELETE /api/blogs error:", error);
    return NextResponse.json(
      { status: "error", message: "Failed to delete blog", error: error.message },
      { status: 500 }
    );
  }
}
