import Link from "next/link";
import connectToDatabase from "@/lib/mongodb";
import Blog from "@/models/Blog";
import Footer from "@/components/common/Footer";
import {
  Calendar,
  Clock,
  Sparkles,
  ArrowRight,
  Search,
  BookOpen,
  TrendingUp,
  Tag,
} from "lucide-react";

export const metadata = {
  title: "Investment Insights & Market Blogs | SBD Commercial Avenue",
  description:
    "Explore latest commercial real-estate updates, payment plans, architectural spotlights, and property investment guides for SBD Commercial Avenue.",
};

export const revalidate = 60; // ISR cache revalidation every minute

async function getPublishedBlogs() {
  try {
    await connectToDatabase();
    const blogs = await Blog.find({ status: "Published" })
      .sort({ isFeatured: -1, publishedAt: -1, createdAt: -1 })
      .lean();
    return JSON.parse(JSON.stringify(blogs));
  } catch (err) {
    console.error("Error fetching blogs for /blogs page:", err);
    return [];
  }
}

export default async function BlogsPage() {
  const blogs = await getPublishedBlogs();
  const featuredBlog = blogs.find((b) => b.isFeatured) || blogs[0];
  const regularBlogs = featuredBlog ? blogs.filter((b) => b._id !== featuredBlog._id) : blogs;

  return (
    <div className="min-h-screen bg-black text-white selection:bg-[#d5b45f] selection:text-black">
      {/* Hero Header Strip */}
      <section className="relative pt-36 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Ambient Glows */}
        <div className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[800px] h-[500px] rounded-full ambient-gold-glow-soft" />
        
        <div className="mx-auto max-w-7xl relative z-10 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#d5b45f]/40 bg-[#d5b45f]/10 px-4 py-1.5 text-xs font-semibold text-[#d5b45f] uppercase tracking-wider mb-6">
            <Sparkles className="h-3.5 w-3.5" />
            <span>SBD Editorial & Market Insights</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white max-w-4xl mx-auto leading-tight">
            Commercial Intelligence & Property Guides
          </h1>

          <p className="mt-4 text-sm sm:text-base text-zinc-400 max-w-2xl mx-auto leading-relaxed">
            Expert analysis, construction progress updates, and financial ROI projections to guide your real-estate portfolio at SBD Commercial Avenue.
          </p>
        </div>
      </section>

      {/* Main Content Area */}
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-28">
        
        {/* If no blogs */}
        {blogs.length === 0 ? (
          <div className="py-24 text-center rounded-3xl border border-white/10 bg-[#0e1017] p-8 max-w-xl mx-auto">
            <BookOpen className="h-12 w-12 text-[#d5b45f] mx-auto mb-4 opacity-70" />
            <h3 className="text-xl font-bold text-white">Editorial Articles Coming Soon</h3>
            <p className="text-xs text-zinc-400 mt-2 leading-relaxed">
              Our market research team is finalizing comprehensive investment reports and construction milestones for SBD Commercial Avenue. Stay tuned!
            </p>
            <Link
              href="/"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#d5b45f] px-5 py-2.5 text-xs font-bold text-black hover:bg-[#e2c374] transition"
            >
              <span>Explore Project Units</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        ) : (
          <div className="space-y-16">
            
            {/* Featured Article Hero Card */}
            {featuredBlog && (
              <div className="relative group rounded-3xl overflow-hidden border border-white/15 bg-gradient-to-b from-[#13151f] to-[#0a0b0e] p-6 sm:p-10 shadow-2xl transition hover:border-[#d5b45f]/40">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  
                  {/* Left: Content */}
                  <div className="lg:col-span-7 space-y-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-[#d5b45f]/20 border border-[#d5b45f]/40 px-3 py-1 text-[11px] font-bold text-[#d5b45f] uppercase tracking-wider">
                        ★ Featured Spotlight
                      </span>
                      <span className="rounded-full bg-white/5 border border-white/10 px-3 py-1 text-[11px] text-zinc-300">
                        {featuredBlog.category}
                      </span>
                    </div>

                    <Link href={`/blogs/${featuredBlog.slug}`}>
                      <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-tight group-hover:text-[#d5b45f] transition duration-300">
                        {featuredBlog.title}
                      </h2>
                    </Link>

                    <p className="text-sm text-zinc-300 leading-relaxed line-clamp-3">
                      {featuredBlog.excerpt || "Explore key opportunities and strategic advantages."}
                    </p>

                    {/* Author & Read Time */}
                    <div className="flex items-center gap-4 text-xs text-zinc-400 pt-2 border-t border-white/10">
                      <div className="flex items-center gap-2">
                        <div className="h-7 w-7 rounded-full bg-[#d5b45f]/20 border border-[#d5b45f]/40 flex items-center justify-center text-[#d5b45f] font-bold text-xs">
                          {featuredBlog.author?.name ? featuredBlog.author.name[0] : "S"}
                        </div>
                        <span className="font-semibold text-white">
                          {featuredBlog.author?.name || "SBD Editorial Team"}
                        </span>
                      </div>

                      <span>•</span>

                      <div className="flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5 text-[#d5b45f]" />
                        <span>{featuredBlog.readTime || "4 min read"}</span>
                      </div>

                      <span>•</span>

                      <div>
                        {new Date(featuredBlog.publishedAt || featuredBlog.createdAt).toLocaleDateString("en-PK", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </div>
                    </div>

                    {/* Read Full Article CTA */}
                    <div className="pt-2">
                      <Link
                        href={`/blogs/${featuredBlog.slug}`}
                        className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#d5b45f] to-[#b89542] hover:from-[#e2c374] hover:to-[#c8a44d] px-5 py-2.5 text-xs font-bold text-black shadow-lg transition"
                      >
                        <span>Read Full Analysis</span>
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>

                  {/* Right: Cover Image */}
                  <div className="lg:col-span-5">
                    <Link
                      href={`/blogs/${featuredBlog.slug}`}
                      className="block relative aspect-[16/10] rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-black"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={featuredBlog.coverImage}
                        alt={featuredBlog.title}
                        fetchPriority="high"
                        className="h-full w-full object-cover group-hover:scale-105 transition duration-500"
                      />
                    </Link>
                  </div>
                </div>
              </div>
            )}

            {/* Grid of Regular Articles */}
            {regularBlogs.length > 0 && (
              <div>
                <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/10">
                  <h3 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-[#d5b45f]" />
                    <span>Latest Publications</span>
                  </h3>
                  <span className="text-xs text-zinc-400">
                    {regularBlogs.length} Article{regularBlogs.length > 1 ? "s" : ""}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {regularBlogs.map((blog) => {
                    const pubDate = new Date(blog.publishedAt || blog.createdAt).toLocaleDateString(
                      "en-PK",
                      {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      }
                    );

                    return (
                      <article
                        key={blog._id}
                        className="cv-auto-card group flex flex-col rounded-3xl border border-white/10 bg-[#0e1017] overflow-hidden hover:border-[#d5b45f]/40 transition duration-300 shadow-xl"
                      >
                        {/* Cover Image */}
                        <Link
                          href={`/blogs/${blog.slug}`}
                          className="relative aspect-video w-full overflow-hidden bg-black block"
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={blog.coverImage}
                            alt={blog.title}
                            loading="lazy"
                            decoding="async"
                            className="h-full w-full object-cover group-hover:scale-105 transition duration-500"
                          />
                          <span className="absolute top-3 left-3 rounded-full bg-black/70 backdrop-blur-md border border-white/15 px-2.5 py-0.5 text-[10px] font-semibold text-[#d5b45f]">
                            {blog.category}
                          </span>
                        </Link>

                        {/* Body Details */}
                        <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                          <div className="space-y-2">
                            <div className="flex items-center gap-2 text-[11px] text-zinc-400">
                              <Calendar className="h-3 w-3 text-[#d5b45f]" />
                              <span>{pubDate}</span>
                              <span>•</span>
                              <Clock className="h-3 w-3 text-[#d5b45f]" />
                              <span>{blog.readTime || "3 min"}</span>
                            </div>

                            <Link href={`/blogs/${blog.slug}`}>
                              <h4 className="text-base sm:text-lg font-bold text-white group-hover:text-[#d5b45f] transition line-clamp-2 leading-snug">
                                {blog.title}
                              </h4>
                            </Link>

                            <p className="text-xs text-zinc-400 line-clamp-2 leading-relaxed">
                              {blog.excerpt || "Click to read full article overview."}
                            </p>
                          </div>

                          {/* Footer: Author & Read Link */}
                          <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs">
                            <span className="text-zinc-400 font-medium">
                              By {blog.author?.name || "SBD Team"}
                            </span>

                            <Link
                              href={`/blogs/${blog.slug}`}
                              className="inline-flex items-center gap-1 font-semibold text-[#d5b45f] hover:underline"
                            >
                              <span>Read Post</span>
                              <ArrowRight className="h-3 w-3" />
                            </Link>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
