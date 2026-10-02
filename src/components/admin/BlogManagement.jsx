"use client";

import { useState, useEffect, useMemo, useCallback } from "react";
import Image from "next/image";
import {
  FileText,
  Plus,
  Search,
  Sparkles,
  Eye,
  Edit3,
  Trash2,
  CheckCircle2,
  Clock,
  RefreshCw,
  X,
  AlertCircle,
  Tag,
  ExternalLink,
  BookOpen,
  TrendingUp,
} from "lucide-react";
import BlogEditorModal from "./BlogEditorModal";
import BlogPreviewModal from "./BlogPreviewModal";

export default function BlogManagement({ currentUser, showToast }) {
  const [blogs, setBlogs] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("All");
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Modals state
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [blogToEdit, setBlogToEdit] = useState(null);
  const [previewBlog, setPreviewBlog] = useState(null);
  const [deleteConfirmBlog, setDeleteConfirmBlog] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  // Fetch blogs from API
  const fetchBlogs = useCallback(async () => {
    setIsLoading(true);
    try {
      const res = await fetch("/api/blogs");
      const data = await res.json();
      if (res.ok && data.status === "success") {
        setBlogs(data.data || []);
      }
    } catch (err) {
      console.error("Error loading blogs:", err);
      showToast?.("Error loading blogs from database", "error");
    } finally {
      setIsLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    fetchBlogs();
  }, [fetchBlogs]);

  // Compute metrics
  const stats = useMemo(() => {
    const total = blogs.length;
    const published = blogs.filter((b) => b.status === "Published").length;
    const drafts = blogs.filter((b) => b.status === "Draft").length;
    const totalViews = blogs.reduce((acc, b) => acc + (b.views || 0), 0);
    return { total, published, drafts, totalViews };
  }, [blogs]);

  // Available categories in data
  const availableCategories = useMemo(() => {
    const set = new Set();
    blogs.forEach((b) => {
      if (b.category) set.add(b.category);
    });
    return ["All", ...Array.from(set)];
  }, [blogs]);

  // Filtered blogs
  const filteredBlogs = useMemo(() => {
    return blogs.filter((b) => {
      // Status filter
      if (selectedStatus !== "All" && b.status !== selectedStatus) {
        return false;
      }
      // Category filter
      if (selectedCategory !== "All" && b.category !== selectedCategory) {
        return false;
      }
      // Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchTitle = b.title?.toLowerCase().includes(q);
        const matchExcerpt = b.excerpt?.toLowerCase().includes(q);
        const matchCategory = b.category?.toLowerCase().includes(q);
        const matchAuthor = b.author?.name?.toLowerCase().includes(q);
        const matchTags = Array.isArray(b.tags) && b.tags.some((t) => t.toLowerCase().includes(q));
        return matchTitle || matchExcerpt || matchCategory || matchAuthor || matchTags;
      }
      return true;
    });
  }, [blogs, selectedStatus, selectedCategory, searchQuery]);

  // Handle Blog Saved/Updated
  const handleBlogSaved = (savedBlog, isEdit) => {
    if (isEdit) {
      setBlogs((prev) => prev.map((item) => (item._id === savedBlog._id ? savedBlog : item)));
      showToast?.(`Article "${savedBlog.title.slice(0, 30)}..." updated successfully!`);
    } else {
      setBlogs((prev) => [savedBlog, ...prev]);
      showToast?.(`New article published successfully!`);
    }
  };

  // Toggle Publish Status
  const handleToggleStatus = async (blog) => {
    const newStatus = blog.status === "Published" ? "Draft" : "Published";

    // Optimistic update
    setBlogs((prev) =>
      prev.map((item) => (item._id === blog._id ? { ...item, status: newStatus } : item))
    );

    try {
      const res = await fetch("/api/blogs", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: blog._id, status: newStatus }),
      });

      if (res.ok) {
        showToast?.(`Article status changed to "${newStatus}"`);
      } else {
        fetchBlogs();
        showToast?.("Failed to update status on server", "error");
      }
    } catch (err) {
      fetchBlogs();
      showToast?.("Error changing status", "error");
    }
  };

  // Delete Blog
  const handleDeleteBlog = async () => {
    if (!deleteConfirmBlog) return;
    setIsDeleting(true);

    try {
      const res = await fetch(`/api/blogs?id=${deleteConfirmBlog._id}`, {
        method: "DELETE",
      });

      if (res.ok) {
        setBlogs((prev) => prev.filter((b) => b._id !== deleteConfirmBlog._id));
        showToast?.(`Article "${deleteConfirmBlog.title.slice(0, 25)}..." deleted`);
        setDeleteConfirmBlog(null);
      } else {
        showToast?.("Failed to delete blog article", "error");
      }
    } catch (err) {
      showToast?.("Error deleting article", "error");
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* 4 Metric Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Blogs */}
        <div className="rounded-2xl border border-white/10 bg-[#101217] p-4 sm:p-5">
          <div className="flex items-center justify-between text-zinc-400 mb-2">
            <span className="text-xs uppercase tracking-wider font-medium">Total Articles</span>
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#d5b45f]/15 text-[#d5b45f]">
              <FileText className="h-4 w-4" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-bold text-white">{stats.total}</div>
          <div className="mt-1 flex items-center gap-1.5 text-[11px] text-zinc-400">
            <span>Published & drafts combined</span>
          </div>
        </div>

        {/* Live Published */}
        <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/[0.04] p-4 sm:p-5">
          <div className="flex items-center justify-between text-emerald-400 mb-2">
            <span className="text-xs uppercase tracking-wider font-medium">Live on Site</span>
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/20 text-emerald-400">
              <CheckCircle2 className="h-4 w-4" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-bold text-emerald-400">{stats.published}</div>
          <div className="mt-1 text-[11px] text-emerald-400/80">Active & visible to visitors</div>
        </div>

        {/* Drafts */}
        <div className="rounded-2xl border border-amber-500/30 bg-amber-500/[0.04] p-4 sm:p-5">
          <div className="flex items-center justify-between text-amber-400 mb-2">
            <span className="text-xs uppercase tracking-wider font-medium">Drafts</span>
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-500/20 text-amber-400">
              <Clock className="h-4 w-4" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-bold text-amber-400">{stats.drafts}</div>
          <div className="mt-1 text-[11px] text-amber-400/80">In-progress articles</div>
        </div>

        {/* Total Views */}
        <div className="rounded-2xl border border-blue-500/30 bg-blue-500/[0.04] p-4 sm:p-5">
          <div className="flex items-center justify-between text-blue-400 mb-2">
            <span className="text-xs uppercase tracking-wider font-medium">Article Reads</span>
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-500/20 text-blue-400">
              <TrendingUp className="h-4 w-4" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-bold text-blue-400">{stats.totalViews}</div>
          <div className="mt-1 text-[11px] text-zinc-400">Total reader views captured</div>
        </div>
      </div>

      {/* Control Bar: Search, Filters & Add New Blog */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#101217] p-4">
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-zinc-500">
            <Search className="h-4 w-4" />
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search blogs by title, keywords, category..."
            className="w-full rounded-xl border border-white/10 bg-[#161820] py-2 pl-9 pr-4 text-xs text-white placeholder-zinc-500 focus:border-[#d5b45f] focus:outline-none"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute inset-y-0 right-0 flex items-center pr-3 text-zinc-400 hover:text-white"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        {/* Filters & Action */}
        <div className="flex flex-wrap items-center gap-2.5">
          {/* Status Buttons */}
          <div className="flex items-center rounded-lg border border-white/10 bg-[#161820] p-0.5">
            {["All", "Published", "Draft"].map((st) => (
              <button
                key={st}
                onClick={() => setSelectedStatus(st)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition cursor-pointer ${
                  selectedStatus === st
                    ? "bg-[#d5b45f] text-black font-semibold shadow-sm"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                {st}
              </button>
            ))}
          </div>

          {/* Category Dropdown */}
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="rounded-lg border border-white/10 bg-[#161820] px-3 py-2 text-xs text-zinc-300 focus:border-[#d5b45f] focus:outline-none cursor-pointer"
          >
            {availableCategories.map((c) => (
              <option key={c} value={c} className="bg-[#161820]">
                {c === "All" ? "All Categories" : c}
              </option>
            ))}
          </select>

          {/* Refresh */}
          <button
            onClick={fetchBlogs}
            disabled={isLoading}
            className="rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 p-2 text-zinc-300 hover:text-white transition cursor-pointer"
            title="Refresh blogs"
          >
            <RefreshCw className={`h-4 w-4 ${isLoading ? "animate-spin" : ""}`} />
          </button>

          {/* + Add New Blog Button */}
          <button
            onClick={() => {
              setBlogToEdit(null);
              setIsEditorOpen(true);
            }}
            className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#d5b45f] to-[#b89542] hover:from-[#e2c374] hover:to-[#c8a44d] px-4 py-2 text-xs font-bold text-black shadow-lg shadow-[#d5b45f]/20 transition cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            <span>+ Write New Blog</span>
          </button>
        </div>
      </div>

      {/* Blog Articles Table */}
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#101217] shadow-xl">
        {isLoading ? (
          <div className="py-20 text-center">
            <div className="mx-auto h-8 w-8 border-2 border-[#d5b45f] border-t-transparent rounded-full animate-spin mb-3" />
            <p className="text-xs text-zinc-400">Loading blog articles...</p>
          </div>
        ) : filteredBlogs.length === 0 ? (
          <div className="py-20 px-4 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/5 border border-white/10 text-zinc-500 mb-4">
              <BookOpen className="h-7 w-7 text-[#d5b45f]" />
            </div>
            <h3 className="text-base font-semibold text-white">No Articles Found</h3>
            <p className="text-xs text-zinc-400 max-w-sm mx-auto mt-1">
              {searchQuery || selectedStatus !== "All" || selectedCategory !== "All"
                ? "No articles matched your search or filters. Try resetting filters."
                : "You have not published any blogs yet. Click '+ Write New Blog' to create your first luxury real estate article."}
            </p>
            <button
              onClick={() => {
                setBlogToEdit(null);
                setIsEditorOpen(true);
              }}
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#d5b45f] px-4 py-2 text-xs font-semibold text-black hover:bg-[#e2c374] transition"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Create First Blog</span>
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-white/10 bg-white/[0.02] text-zinc-400 uppercase tracking-wider text-[10px]">
                  <th className="py-3.5 px-4 font-semibold">Article & Thumbnail</th>
                  <th className="py-3.5 px-4 font-semibold">Category</th>
                  <th className="py-3.5 px-4 font-semibold">Author & Read Time</th>
                  <th className="py-3.5 px-4 font-semibold">Status (Click to toggle)</th>
                  <th className="py-3.5 px-4 font-semibold">Views / Date</th>
                  <th className="py-3.5 px-4 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {filteredBlogs.map((blog) => {
                  const dateStr = blog.publishedAt
                    ? new Date(blog.publishedAt).toLocaleDateString("en-PK", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })
                    : new Date(blog.createdAt).toLocaleDateString("en-PK", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      });

                  return (
                    <tr
                      key={blog._id}
                      className="hover:bg-white/[0.02] transition duration-150 group"
                    >
                      {/* Thumbnail & Title */}
                      <td className="py-3.5 px-4 max-w-sm">
                        <div className="flex items-center gap-3">
                          <div
                            onClick={() => setPreviewBlog(blog)}
                            className="relative h-12 w-16 sm:h-14 sm:w-20 rounded-xl overflow-hidden border border-white/10 shrink-0 bg-black cursor-pointer group-hover:border-[#d5b45f]/50 transition"
                          >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={blog.coverImage}
                              alt={blog.title}
                              className="h-full w-full object-cover group-hover:scale-105 transition duration-300"
                            />
                            {blog.isFeatured && (
                              <span className="absolute top-1 left-1 rounded bg-[#d5b45f] text-black text-[8px] font-bold px-1 uppercase tracking-tighter">
                                ★ Pin
                              </span>
                            )}
                          </div>

                          <div className="min-w-0">
                            <h4
                              onClick={() => setPreviewBlog(blog)}
                              className="font-semibold text-white text-xs sm:text-sm hover:text-[#d5b45f] transition cursor-pointer truncate"
                              title={blog.title}
                            >
                              {blog.title}
                            </h4>
                            <p className="text-[11px] text-zinc-400 truncate mt-0.5" title={blog.excerpt}>
                              {blog.excerpt || "No excerpt provided"}
                            </p>
                          </div>
                        </div>
                      </td>

                      {/* Category */}
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <span className="rounded-lg bg-white/5 border border-white/10 px-2.5 py-1 text-[11px] font-medium text-zinc-300">
                          {blog.category || "General"}
                        </span>
                      </td>

                      {/* Author & Read Time */}
                      <td className="py-3.5 px-4 whitespace-nowrap text-zinc-400">
                        <div className="font-medium text-white">{blog.author?.name || "Editorial"}</div>
                        <div className="text-[10px] text-zinc-500 mt-0.5">{blog.readTime || "3 min read"}</div>
                      </td>

                      {/* Status Toggle Button */}
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <button
                          onClick={() => handleToggleStatus(blog)}
                          className={`rounded-lg border px-2.5 py-1 text-xs font-semibold transition cursor-pointer flex items-center gap-1.5 ${
                            blog.status === "Published"
                              ? "bg-emerald-500/15 border-emerald-500/30 text-emerald-300 hover:bg-emerald-500/25"
                              : "bg-amber-500/15 border-amber-500/30 text-amber-300 hover:bg-amber-500/25"
                          }`}
                          title="Click to toggle status"
                        >
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${
                              blog.status === "Published" ? "bg-emerald-400" : "bg-amber-400"
                            }`}
                          />
                          <span>{blog.status || "Draft"}</span>
                        </button>
                      </td>

                      {/* Views & Date */}
                      <td className="py-3.5 px-4 whitespace-nowrap text-zinc-400">
                        <div className="text-zinc-300 font-medium">{dateStr}</div>
                        <div className="text-[10px] text-zinc-500 mt-0.5">👁️ {blog.views || 0} views</div>
                      </td>

                      {/* Actions */}
                      <td className="py-3.5 px-4 text-right whitespace-nowrap">
                        <div className="flex items-center justify-end gap-1.5">
                          {/* Reader Preview */}
                          <button
                            onClick={() => setPreviewBlog(blog)}
                            className="rounded-lg p-1.5 text-zinc-400 hover:text-white hover:bg-white/10 transition cursor-pointer"
                            title="Full Magazine Reader Preview"
                          >
                            <Eye className="h-4 w-4" />
                          </button>

                          {/* Edit */}
                          <button
                            onClick={() => {
                              setBlogToEdit(blog);
                              setIsEditorOpen(true);
                            }}
                            className="rounded-lg p-1.5 text-zinc-400 hover:text-[#d5b45f] hover:bg-[#d5b45f]/10 transition cursor-pointer"
                            title="Edit Article"
                          >
                            <Edit3 className="h-4 w-4" />
                          </button>

                          {/* Delete */}
                          <button
                            onClick={() => setDeleteConfirmBlog(blog)}
                            className="rounded-lg p-1.5 text-red-400 hover:text-red-300 hover:bg-red-500/10 transition cursor-pointer"
                            title="Delete Article"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* ==================================================================== */}
      {/* 1. Blog Editor Modal */}
      {/* ==================================================================== */}
      <BlogEditorModal
        isOpen={isEditorOpen}
        onClose={() => setIsEditorOpen(false)}
        blogToEdit={blogToEdit}
        onSave={handleBlogSaved}
        currentUser={currentUser}
      />

      {/* ==================================================================== */}
      {/* 2. Blog Preview Modal */}
      {/* ==================================================================== */}
      <BlogPreviewModal
        isOpen={!!previewBlog}
        blog={previewBlog}
        onClose={() => setPreviewBlog(null)}
        onEdit={(b) => {
          setBlogToEdit(b);
          setIsEditorOpen(true);
        }}
      />

      {/* ==================================================================== */}
      {/* 3. Delete Confirmation Modal */}
      {/* ==================================================================== */}
      {deleteConfirmBlog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm animate-in fade-in">
          <div className="w-full max-w-sm rounded-2xl border border-red-500/30 bg-[#141215] p-6 shadow-2xl text-white">
            <div className="flex items-center gap-3 mb-3 text-red-400">
              <AlertCircle className="h-6 w-6" />
              <h3 className="text-base font-semibold">Delete Article?</h3>
            </div>
            <p className="text-xs text-zinc-400 mb-5 leading-relaxed">
              Are you sure you want to permanently delete{" "}
              <strong className="text-white">“{deleteConfirmBlog.title}”</strong>? This action cannot be undone.
            </p>
            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setDeleteConfirmBlog(null)}
                className="rounded-xl border border-white/10 px-4 py-2 text-xs text-zinc-300 hover:text-white cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={isDeleting}
                onClick={handleDeleteBlog}
                className="rounded-xl bg-red-600 hover:bg-red-500 px-4 py-2 text-xs font-semibold text-white shadow-lg transition cursor-pointer disabled:opacity-50"
              >
                {isDeleting ? "Deleting..." : "Yes, Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
