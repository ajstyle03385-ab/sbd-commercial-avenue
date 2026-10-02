"use client";

import { X, Calendar, Clock, User, Tag, Share2, Edit3, Sparkles } from "lucide-react";

export default function BlogPreviewModal({ blog, isOpen, onClose, onEdit }) {
  if (!isOpen || !blog) return null;

  const dateStr = blog.publishedAt
    ? new Date(blog.publishedAt).toLocaleDateString("en-PK", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : blog.createdAt
    ? new Date(blog.createdAt).toLocaleDateString("en-PK", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "Recent";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md overflow-y-auto animate-in fade-in">
      <div className="relative w-full max-w-4xl rounded-3xl border border-white/15 bg-[#0e1017] shadow-2xl shadow-black my-8 flex flex-col max-h-[92vh] overflow-hidden text-white">
        
        {/* Top Control Bar */}
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-3.5 bg-[#131620]/90">
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-[#d5b45f]/15 border border-[#d5b45f]/30 px-2.5 py-0.5 text-[10px] font-semibold text-[#d5b45f] uppercase tracking-wider">
              {blog.category || "Commercial Real Estate"}
            </span>
            <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${
              blog.status === "Published"
                ? "bg-emerald-500/15 border border-emerald-500/30 text-emerald-300"
                : "bg-amber-500/15 border border-amber-500/30 text-amber-300"
            }`}>
              ● {blog.status || "Draft"}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {onEdit && (
              <button
                onClick={() => {
                  onClose();
                  onEdit(blog);
                }}
                className="flex items-center gap-1.5 rounded-xl border border-[#d5b45f]/40 bg-[#d5b45f]/15 hover:bg-[#d5b45f]/25 px-3 py-1.5 text-xs font-semibold text-[#d5b45f] transition cursor-pointer"
              >
                <Edit3 className="h-3.5 w-3.5" />
                <span>Edit Article</span>
              </button>
            )}

            <button
              onClick={onClose}
              className="rounded-xl p-1.5 text-zinc-400 hover:text-white hover:bg-white/10 transition cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Reader Body */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-10 space-y-8">
          
          {/* Article Header Info */}
          <div className="space-y-4">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-tight">
              {blog.title}
            </h1>

            {/* Author & Meta Strip */}
            <div className="flex flex-wrap items-center gap-4 text-xs text-zinc-400 border-y border-white/10 py-3">
              <div className="flex items-center gap-2">
                <div className="h-7 w-7 rounded-full bg-[#d5b45f]/20 border border-[#d5b45f]/30 flex items-center justify-center text-[#d5b45f] font-bold text-xs">
                  {blog.author?.name ? blog.author.name[0] : "S"}
                </div>
                <div>
                  <span className="font-semibold text-white block">
                    {blog.author?.name || "SBD Editorial Team"}
                  </span>
                  <span className="text-[10px] text-zinc-500">
                    {blog.author?.role || "Market Specialist"}
                  </span>
                </div>
              </div>

              <div className="h-3 w-px bg-white/10" />

              <div className="flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-[#d5b45f]" />
                <span>{dateStr}</span>
              </div>

              <div className="flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-[#d5b45f]" />
                <span>{blog.readTime || "3 min read"}</span>
              </div>

              <div className="flex items-center gap-1.5">
                <span>• {blog.views || 0} views</span>
              </div>
            </div>

            {/* Excerpt Lead */}
            {blog.excerpt && (
              <p className="text-sm sm:text-base text-zinc-300 font-medium leading-relaxed italic border-l-2 border-[#d5b45f] pl-4">
                {blog.excerpt}
              </p>
            )}
          </div>

          {/* Cover Banner */}
          {blog.coverImage && (
            <div className="relative aspect-[21/9] w-full rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-black">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={blog.coverImage}
                alt={blog.coverImageAlt || blog.title}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          {/* Main Body HTML Content */}
          <div
            className="prose prose-invert max-w-none text-zinc-200 text-sm sm:text-base leading-relaxed space-y-5
              [&>h2]:text-xl sm:[&>h2]:text-2xl [&>h2]:font-bold [&>h2]:text-white [&>h2]:mt-8 [&>h2]:mb-3 [&>h2]:tracking-tight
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
              <span className="text-xs uppercase tracking-wider text-zinc-500 font-medium block mb-2">
                Keywords & Tags:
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
        </div>
      </div>
    </div>
  );
}
