import Link from "next/link";
import { notFound } from "next/navigation";
import connectToDatabase from "@/lib/mongodb";
import Blog from "@/models/Blog";
import Footer from "@/components/common/Footer";
import {
  Calendar,
  Clock,
  ArrowLeft,
  Share2,
  Tag,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Building,
} from "lucide-react";

export const revalidate = 60;

// Dynamic SEO Metadata for individual blog
export async function generateMetadata({ params }) {
  const { slug } = await params;
  try {
    await connectToDatabase();
    const blog = await Blog.findOne({ slug, status: "Published" }).lean();
    if (!blog) {
      return {
        title: "Article Not Found | SBD Commercial Avenue",
      };
    }

    const title = blog.seo?.metaTitle || `${blog.title} | SBD Commercial Avenue`;
    const description = blog.seo?.metaDescription || blog.excerpt || "";

    return {
      title,
      description,
      openGraph: {
        title,
        description,
        type: "article",
        publishedTime: blog.publishedAt,
        authors: [blog.author?.name || "SBD Commercial Avenue"],
        images: blog.coverImage ? [{ url: blog.coverImage }] : [],
      },
      twitter: {
        card: "summary_large_image",
        title,
        description,
        images: blog.coverImage ? [blog.coverImage] : [],
      },
    };
  } catch (e) {
    return {
      title: "Commercial Intelligence | SBD Commercial Avenue",
    };
  }
}

async function getBlogData(slug) {
  try {
    await connectToDatabase();
    // Atomically increment views
    const blog = await Blog.findOneAndUpdate(
      { slug, status: "Published" },
      { $inc: { views: 1 } },
      { new: true }
    ).lean();

    if (!blog) return null;

    // Fetch related articles
    const related = await Blog.find({
      category: blog.category,
      slug: { $ne: slug },
      status: "Published",
    })
      .limit(3)
      .select("title slug excerpt coverImage category readTime publishedAt")
      .lean();

    return {
      blog: JSON.parse(JSON.stringify(blog)),
      related: JSON.parse(JSON.stringify(related)),
    };
  } catch (err) {
    console.error("Error fetching blog post:", err);
    return null;
  }
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const data = await getBlogData(slug);

  if (!data || !data.blog) {
    notFound();
  }

  const { blog, related } = data;

  const pubDate = new Date(blog.publishedAt || blog.createdAt).toLocaleDateString("en-PK", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <div className="min-h-screen bg-black text-white selection:bg-[#d5b45f] selection:text-black">
      {/* Top Banner & Breadcrumb */}
      <section className="relative pt-32 pb-12 px-4 sm:px-6 lg:px-8 border-b border-white/10 overflow-hidden">
        {/* Ambient Glow */}
        <div className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[700px] h-[400px] rounded-full ambient-gold-glow-soft" />

        <div className="mx-auto max-w-4xl relative z-10 space-y-5">
          {/* Back link */}
          <Link
            href="/blogs"
            className="inline-flex items-center gap-2 text-xs font-semibold text-zinc-400 hover:text-[#d5b45f] transition"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to All Articles</span>
          </Link>

          {/* Category Chip */}
          <div>
            <span className="rounded-full bg-[#d5b45f]/15 border border-[#d5b45f]/30 px-3 py-1 text-xs font-bold text-[#d5b45f] uppercase tracking-wider">
              {blog.category}
            </span>
          </div>

          {/* Title */}
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
            {blog.title}
          </h1>

          {/* Author & Meta */}
          <div className="flex flex-wrap items-center gap-4 text-xs text-zinc-400 border-t border-white/10 pt-4">
            <div className="flex items-center gap-2.5">
              <div className="h-8 w-8 rounded-full bg-[#d5b45f]/20 border border-[#d5b45f]/40 flex items-center justify-center text-[#d5b45f] font-bold text-xs">
                {blog.author?.name ? blog.author.name[0] : "S"}
              </div>
              <div>
                <span className="font-semibold text-white block">
                  {blog.author?.name || "SBD Editorial Team"}
                </span>
                <span className="text-[10px] text-zinc-500">
                  {blog.author?.role || "Market Analyst"}
                </span>
              </div>
            </div>

            <div className="h-3 w-px bg-white/10" />

            <div className="flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-[#d5b45f]" />
              <span>{pubDate}</span>
            </div>

            <div className="flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-[#d5b45f]" />
              <span>{blog.readTime || "4 min read"}</span>
            </div>

            <div className="text-[11px] text-zinc-500">
              <span>• {blog.views || 1} views</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Body */}
      <main className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        {/* Cover Photo */}
        {blog.coverImage && (
          <div className="relative aspect-[21/10] w-full rounded-3xl overflow-hidden border border-white/15 shadow-2xl bg-black">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={blog.coverImage}
              alt={blog.coverImageAlt || blog.title}
              fetchPriority="high"
              className="w-full h-full object-cover"
            />
          </div>
        )}

        {/* Excerpt Lead */}
        {blog.excerpt && (
          <p className="text-base sm:text-lg text-zinc-300 font-medium leading-relaxed italic border-l-2 border-[#d5b45f] pl-5">
            {blog.excerpt}
          </p>
        )}

        {/* HTML Content */}
        <article
          className="prose prose-invert max-w-none text-zinc-200 text-sm sm:text-base leading-relaxed space-y-6
            [&>h2]:text-xl sm:[&>h2]:text-2xl [&>h2]:font-bold [&>h2]:text-white [&>h2]:mt-10 [&>h2]:mb-3 [&>h2]:tracking-tight
            [&>h3]:text-lg [&>h3]:font-semibold [&>h3]:text-[#d5b45f] [&>h3]:mt-6 [&>h3]:mb-2
            [&>p]:leading-relaxed [&>p]:text-zinc-300
            [&>ul]:list-disc [&>ul]:pl-6 [&>ul]:space-y-2 [&>ul]:text-zinc-300
            [&>ol]:list-decimal [&>ol]:pl-6 [&>ol]:space-y-2 [&>ol]:text-zinc-300
            [&>blockquote]:border-l-4 [&>blockquote]:border-[#d5b45f] [&>blockquote]:pl-4 [&>blockquote]:italic [&>blockquote]:text-zinc-300 [&>blockquote]:my-6 [&>blockquote]:bg-[#d5b45f]/[0.03] [&>blockquote]:p-4 [&>blockquote]:rounded-r-xl
            [&>strong]:text-white [&>strong]:font-semibold
            [&>.callout-box]:my-6"
          dangerouslySetInnerHTML={{ __html: blog.content }}
        />

        {/* Tags */}
        {blog.tags && blog.tags.length > 0 && (
          <div className="border-t border-white/10 pt-6">
            <span className="text-xs uppercase tracking-wider text-zinc-500 font-semibold block mb-2">
              Topic Tags:
            </span>
            <div className="flex flex-wrap gap-2">
              {blog.tags.map((tag, idx) => (
                <span
                  key={idx}
                  className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-zinc-300"
                >
                  <Tag className="h-3 w-3 text-[#d5b45f]" />
                  <span>{tag}</span>
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Project Investment CTA Card */}
        <div className="rounded-3xl border border-[#d5b45f]/30 bg-gradient-to-br from-[#161824] via-[#10121a] to-[#0c0e14] p-8 shadow-2xl relative overflow-hidden">
          <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <span className="rounded-full bg-[#d5b45f]/20 border border-[#d5b45f]/40 px-3 py-1 text-[11px] font-bold text-[#d5b45f] uppercase tracking-wider">
                Invest in SBD Commercial Avenue
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                Ready to Secure Your Commercial Retail or Apartment Unit?
              </h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Connect directly with our sales desk to download official floor plan blueprints and lock in pre-launch payment plans.
              </p>
            </div>

            <Link
              href="/#contact"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#d5b45f] to-[#b89542] hover:from-[#e2c374] hover:to-[#c8a44d] px-6 py-3 text-xs font-bold text-black shadow-lg transition shrink-0"
            >
              <span>Inquire About Pricing</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Related Articles */}
        {related && related.length > 0 && (
          <div className="pt-8 border-t border-white/10 space-y-6">
            <h3 className="text-lg font-bold text-white tracking-tight">Related Articles</h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {related.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/blogs/${rel.slug}`}
                  className="group rounded-2xl border border-white/10 bg-[#0e1017] p-4 block hover:border-[#d5b45f]/40 transition"
                >
                  <div className="relative aspect-video rounded-xl overflow-hidden bg-black mb-3">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={rel.coverImage}
                      alt={rel.title}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover group-hover:scale-105 transition duration-300"
                    />
                  </div>
                  <span className="text-[10px] text-[#d5b45f] font-semibold uppercase">
                    {rel.category}
                  </span>
                  <h4 className="text-xs font-semibold text-white group-hover:text-[#d5b45f] transition line-clamp-2 mt-1">
                    {rel.title}
                  </h4>
                </Link>
              ))}
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
