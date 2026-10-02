"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import {
  X,
  Sparkles,
  Image as ImageIcon,
  FileText,
  Search,
  Globe,
  Tag,
  User,
  Clock,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  Heading2,
  Heading3,
  Bold,
  Italic,
  List,
  ListOrdered,
  Quote,
  Minus,
  Eye,
  Edit3,
  ExternalLink,
} from "lucide-react";

// Curated luxury commercial & real estate high-res image presets
const IMAGE_PRESETS = [
  {
    label: "Modern Glass Facade",
    url: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80",
    category: "Commercial Architecture",
  },
  {
    label: "Luxury Retail Atrium",
    url: "https://images.unsplash.com/photo-1555636222-cae831e670b3?auto=format&fit=crop&w=1200&q=80",
    category: "Retail Showrooms",
  },
  {
    label: "Islamabad Twilight Skyline",
    url: "https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=1200&q=80",
    category: "Gulberg Greens",
  },
  {
    label: "Executive Corporate Suite",
    url: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
    category: "Offices",
  },
  {
    label: "Luxury High-End Penthouse",
    url: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80",
    category: "Apartments",
  },
  {
    label: "Modern Structural Engineering",
    url: "https://images.unsplash.com/photo-1541888946425-d0fbb18615f7?auto=format&fit=crop&w=1200&q=80",
    category: "Construction",
  },
  {
    label: "Rooftop Open-Air Dining",
    url: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80",
    category: "Food Court",
  },
  {
    label: "Futuristic Glass Atrium",
    url: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1200&q=80",
    category: "Interior Design",
  },
];

const CATEGORIES = [
  "Commercial Real Estate",
  "Investment Insights",
  "Gulberg Greens Islamabad",
  "Construction Updates",
  "Retail & Showrooms",
  "Executive Apartments",
  "Architecture & Design",
  "Market Trends & ROI",
];

function generateSlug(text) {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-")
    .replace(/[^\w-]+/g, "")
    .replace(/--+/g, "-")
    .replace(/^-+/, "")
    .replace(/-+$/, "");
}

export default function BlogEditorModal({
  isOpen,
  onClose,
  blogToEdit,
  onSave,
  currentUser,
}) {
  const [activeTab, setActiveTab] = useState("content"); // "content" | "seo"
  const [editorMode, setEditorMode] = useState("write"); // "write" | "preview"
  const [showImagePicker, setShowImagePicker] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState("");

  const textareaRef = useRef(null);

  // Form State
  const [formData, setFormData] = useState({
    title: "",
    slug: "",
    category: "Commercial Real Estate",
    excerpt: "",
    content: "",
    coverImage: IMAGE_PRESETS[0].url,
    coverImageAlt: "SBD Commercial Avenue Islamabad",
    tags: "Gulberg Greens, Islamabad, Commercial Real Estate, High ROI",
    authorName: currentUser?.displayName || "SBD Editorial Team",
    authorRole: "Commercial Property Analyst",
    status: "Draft",
    isFeatured: false,
    readTime: "3 min read",
    metaTitle: "",
    metaDescription: "",
    keywords: "SBD Commercial Avenue, Gulberg Greens, Commercial Shops Islamabad",
  });

  const [isManualSlug, setIsManualSlug] = useState(false);

  // Sync state when editing existing blog
  useEffect(() => {
    if (blogToEdit) {
      setFormData({
        title: blogToEdit.title || "",
        slug: blogToEdit.slug || "",
        category: blogToEdit.category || "Commercial Real Estate",
        excerpt: blogToEdit.excerpt || "",
        content: blogToEdit.content || "",
        coverImage: blogToEdit.coverImage || IMAGE_PRESETS[0].url,
        coverImageAlt: blogToEdit.coverImageAlt || "",
        tags: Array.isArray(blogToEdit.tags)
          ? blogToEdit.tags.join(", ")
          : blogToEdit.tags || "",
        authorName: blogToEdit.author?.name || currentUser?.displayName || "SBD Editorial Team",
        authorRole: blogToEdit.author?.role || "Commercial Property Analyst",
        status: blogToEdit.status || "Draft",
        isFeatured: !!blogToEdit.isFeatured,
        readTime: blogToEdit.readTime || "3 min read",
        metaTitle: blogToEdit.seo?.metaTitle || blogToEdit.title || "",
        metaDescription: blogToEdit.seo?.metaDescription || blogToEdit.excerpt || "",
        keywords: Array.isArray(blogToEdit.seo?.keywords)
          ? blogToEdit.seo.keywords.join(", ")
          : blogToEdit.seo?.keywords || "",
      });
      setIsManualSlug(true);
    } else {
      setFormData({
        title: "",
        slug: "",
        category: "Commercial Real Estate",
        excerpt: "",
        content: `<h2>Executive Overview</h2>\n<p>SBD Commercial Avenue is set to redefine luxury commercial investments in Gulberg Greens Islamabad. Offering world-class shopping showrooms, high-footfall dining floors, and executive corporate spaces.</p>\n\n<h3>Key Highlights for Investors</h3>\n<ul>\n  <li>Prime accessibility on the primary commercial avenue</li>\n  <li>High capital appreciation and robust projected rental yields</li>\n  <li>Flexible quarterly payment installments</li>\n</ul>\n\n<blockquote><p>“Position your business at the thriving crossroads of Islamabad and Rawalpindi.”</p></blockquote>`,
        coverImage: IMAGE_PRESETS[0].url,
        coverImageAlt: "SBD Commercial Avenue Islamabad",
        tags: "Gulberg Greens, Islamabad, Commercial Real Estate, High ROI",
        authorName: currentUser?.displayName || "SBD Editorial Team",
        authorRole: "Commercial Property Analyst",
        status: "Draft",
        isFeatured: false,
        readTime: "3 min read",
        metaTitle: "",
        metaDescription: "",
        keywords: "SBD Commercial Avenue, Gulberg Greens, Commercial Shops Islamabad",
      });
      setIsManualSlug(false);
    }
    setFormError("");
    setActiveTab("content");
    setEditorMode("write");
  }, [blogToEdit, currentUser, isOpen]);

  // Handle Title change & auto slug
  const handleTitleChange = (e) => {
    const newTitle = e.target.value;
    setFormData((prev) => {
      const updated = { ...prev, title: newTitle };
      if (!isManualSlug) {
        updated.slug = generateSlug(newTitle);
      }
      if (!prev.metaTitle || prev.metaTitle === prev.title) {
        updated.metaTitle = newTitle;
      }
      return updated;
    });
  };

  // Auto calculate read time when content changes
  const handleContentChange = (e) => {
    const val = e.target.value;
    const words = val.replace(/<[^>]*>/g, "").split(/\s+/).filter(Boolean).length;
    const mins = Math.max(1, Math.ceil(words / 200));
    setFormData((prev) => ({
      ...prev,
      content: val,
      readTime: `${mins} min read`,
    }));
  };

  // Toolbar Formatting helper
  const insertFormatting = (prefix, suffix = "", defaultText = "") => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const text = textarea.value;

    const selectedText = text.substring(start, end) || defaultText;
    const replacement = `${prefix}${selectedText}${suffix}`;

    const newText = text.substring(0, start) + replacement + text.substring(end);

    setFormData((prev) => ({ ...prev, content: newText }));

    setTimeout(() => {
      textarea.focus();
      textarea.setSelectionRange(start + prefix.length, start + prefix.length + selectedText.length);
    }, 0);
  };

  // Submit Handler
  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError("");

    if (!formData.title.trim()) {
      setFormError("Blog article title is required.");
      setActiveTab("content");
      return;
    }

    if (!formData.content.trim()) {
      setFormError("Blog content cannot be empty.");
      setActiveTab("content");
      return;
    }

    setIsSubmitting(true);

    try {
      const payload = {
        title: formData.title.trim(),
        slug: formData.slug.trim() || generateSlug(formData.title),
        category: formData.category,
        excerpt: formData.excerpt.trim(),
        content: formData.content,
        coverImage: formData.coverImage.trim(),
        coverImageAlt: formData.coverImageAlt.trim() || formData.title.trim(),
        tags: formData.tags
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean),
        author: {
          name: formData.authorName.trim() || "SBD Editorial Team",
          role: formData.authorRole.trim() || "Property Specialist",
          avatar: "",
        },
        status: formData.status,
        isFeatured: formData.isFeatured,
        readTime: formData.readTime,
        seo: {
          metaTitle: formData.metaTitle.trim() || formData.title.trim(),
          metaDescription: formData.metaDescription.trim() || formData.excerpt.trim(),
          keywords: formData.keywords
            .split(",")
            .map((k) => k.trim())
            .filter(Boolean),
        },
        authorUser: currentUser?.user || "admin",
      };

      let res;
      if (blogToEdit && blogToEdit._id) {
        res = await fetch("/api/blogs", {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ id: blogToEdit._id, ...payload }),
        });
      } else {
        res = await fetch("/api/blogs", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
      }

      const data = await res.json();

      if (res.ok && data.status === "success") {
        onSave(data.data, !!blogToEdit);
        onClose();
      } else {
        setFormError(data.message || "Failed to save blog post. Please check fields.");
      }
    } catch (err) {
      console.error("Save blog error:", err);
      setFormError("Network or server error while saving article.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md overflow-y-auto animate-in fade-in">
      <div className="relative w-full max-w-5xl rounded-3xl border border-white/15 bg-[#0e1017] shadow-2xl shadow-black my-8 flex flex-col max-h-[92vh] overflow-hidden">
        
        {/* Header Strip */}
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-4 bg-[#131620]/90">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-[#d5b45f]/20 to-[#8c6d1f]/10 border border-[#d5b45f]/40 flex items-center justify-center text-[#d5b45f]">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base sm:text-lg font-bold text-white tracking-tight">
                  {blogToEdit ? "Edit Article" : "Write & Publish New Blog"}
                </h2>
                <span className="rounded-full bg-[#d5b45f]/15 border border-[#d5b45f]/30 px-2 py-0.5 text-[10px] font-semibold text-[#d5b45f] uppercase tracking-wider">
                  SBD Studio
                </span>
              </div>
              <p className="text-xs text-zinc-400">
                Craft luxury articles, real-estate guides, and construction updates for visitors.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="rounded-xl p-2 text-zinc-400 hover:text-white hover:bg-white/10 transition cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Tab Navigation & Status Selector */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-6 py-2.5 bg-[#0b0c10]">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveTab("content")}
              className={`flex items-center gap-2 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                activeTab === "content"
                  ? "bg-[#d5b45f] text-black shadow-sm shadow-[#d5b45f]/20"
                  : "text-zinc-400 hover:text-white hover:bg-white/5"
              }`}
            >
              <FileText className="h-3.5 w-3.5" />
              <span>1. Content & Media</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("seo")}
              className={`flex items-center gap-2 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                activeTab === "seo"
                  ? "bg-[#d5b45f] text-black shadow-sm shadow-[#d5b45f]/20"
                  : "text-zinc-400 hover:text-white hover:bg-white/5"
              }`}
            >
              <Globe className="h-3.5 w-3.5" />
              <span>2. SEO & Search Preview</span>
            </button>
          </div>

          {/* Quick Publish Mode Select */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 text-xs">
              <span className="text-zinc-400 text-[11px] uppercase tracking-wider">Status:</span>
              <select
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                className={`rounded-lg border px-2.5 py-1 text-xs font-semibold focus:outline-none transition cursor-pointer ${
                  formData.status === "Published"
                    ? "bg-emerald-500/15 border-emerald-500/40 text-emerald-300"
                    : "bg-amber-500/15 border-amber-500/40 text-amber-300"
                }`}
              >
                <option value="Draft" className="bg-[#12141c] text-amber-400">
                  ● Save as Draft
                </option>
                <option value="Published" className="bg-[#12141c] text-emerald-400">
                  ★ Publish Live
                </option>
              </select>
            </div>

            <label className="flex items-center gap-1.5 text-xs text-zinc-300 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={formData.isFeatured}
                onChange={(e) => setFormData({ ...formData, isFeatured: e.target.checked })}
                className="h-3.5 w-3.5 rounded border-white/20 accent-[#d5b45f] cursor-pointer"
              />
              <span className="text-[11px]">Pin to Featured</span>
            </label>
          </div>
        </div>

        {/* Error Alert */}
        {formError && (
          <div className="mx-6 mt-4 flex items-center gap-2 rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-xs text-red-300">
            <AlertCircle className="h-4 w-4 shrink-0 text-red-400" />
            <span>{formError}</span>
          </div>
        )}

        {/* Form Body - Scrollable */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* ================================================================ */}
          {/* TAB 1: CONTENT & MEDIA */}
          {/* ================================================================ */}
          {activeTab === "content" && (
            <div className="space-y-6">
              
              {/* Title & Category Row */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="md:col-span-2">
                  <label className="block text-xs uppercase tracking-wider text-zinc-400 font-semibold mb-1.5">
                    Article Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.title}
                    onChange={handleTitleChange}
                    placeholder="e.g. Why SBD Commercial Avenue is Gulberg Greens' Top Investment in 2026"
                    className="w-full rounded-xl border border-white/15 bg-[#14161f] px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 focus:border-[#d5b45f] focus:outline-none focus:ring-1 focus:ring-[#d5b45f] font-medium"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-zinc-400 font-semibold mb-1.5">
                    Category *
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full rounded-xl border border-white/15 bg-[#14161f] px-3.5 py-2.5 text-sm text-white focus:border-[#d5b45f] focus:outline-none"
                  >
                    {CATEGORIES.map((cat) => (
                      <option key={cat} value={cat} className="bg-[#14161f]">
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Slug & Read Time Row */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-[#11131b] border border-white/5 rounded-2xl p-4">
                <div className="md:col-span-2">
                  <div className="flex items-center justify-between mb-1">
                    <label className="block text-[11px] uppercase tracking-wider text-zinc-400 font-medium">
                      URL Slug
                    </label>
                    <button
                      type="button"
                      onClick={() => {
                        setIsManualSlug(false);
                        setFormData((prev) => ({ ...prev, slug: generateSlug(prev.title) }));
                      }}
                      className="text-[10px] text-[#d5b45f] hover:underline cursor-pointer"
                    >
                      Reset from Title
                    </button>
                  </div>
                  <div className="flex items-center rounded-xl border border-white/10 bg-[#0d0e14] px-3 py-1.5 text-xs font-mono text-zinc-400">
                    <span className="text-zinc-500 select-none">/blogs/</span>
                    <input
                      type="text"
                      value={formData.slug}
                      onChange={(e) => {
                        setIsManualSlug(true);
                        setFormData({ ...formData, slug: generateSlug(e.target.value) });
                      }}
                      placeholder="custom-article-slug"
                      className="w-full bg-transparent text-[#d5b45f] focus:outline-none ml-0.5"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-zinc-400 font-medium mb-1">
                    Estimated Read Time
                  </label>
                  <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-[#0d0e14] px-3 py-1.5 text-xs text-white">
                    <Clock className="h-3.5 w-3.5 text-[#d5b45f]" />
                    <input
                      type="text"
                      value={formData.readTime}
                      onChange={(e) => setFormData({ ...formData, readTime: e.target.value })}
                      placeholder="e.g. 4 min read"
                      className="w-full bg-transparent focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Cover Image Selector */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-xs uppercase tracking-wider text-zinc-400 font-semibold">
                    Cover Banner Image *
                  </label>
                  <button
                    type="button"
                    onClick={() => setShowImagePicker(!showImagePicker)}
                    className="text-xs text-[#d5b45f] hover:underline flex items-center gap-1 cursor-pointer font-medium"
                  >
                    <ImageIcon className="h-3.5 w-3.5" />
                    <span>{showImagePicker ? "Hide Presets" : "Choose from Luxury Photo Presets"}</span>
                  </button>
                </div>

                {/* Preset Gallery Picker */}
                {showImagePicker && (
                  <div className="mb-3 rounded-2xl border border-[#d5b45f]/30 bg-[#141620] p-4 animate-in fade-in">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-semibold text-[#d5b45f] uppercase tracking-wider">
                        Select a High-Resolution Curated Real Estate Visual:
                      </span>
                      <span className="text-[11px] text-zinc-400">Click any image to set</span>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {IMAGE_PRESETS.map((preset, idx) => (
                        <div
                          key={idx}
                          onClick={() => {
                            setFormData({
                              ...formData,
                              coverImage: preset.url,
                              coverImageAlt: preset.label,
                            });
                            setShowImagePicker(false);
                          }}
                          className={`group relative rounded-xl overflow-hidden border cursor-pointer transition transform hover:-translate-y-0.5 ${
                            formData.coverImage === preset.url
                              ? "border-[#d5b45f] ring-2 ring-[#d5b45f]/30"
                              : "border-white/10 hover:border-white/30"
                          }`}
                        >
                          <div className="aspect-video w-full bg-black/40 relative">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={preset.url}
                              alt={preset.label}
                              className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                            />
                            {formData.coverImage === preset.url && (
                              <div className="absolute top-1.5 right-1.5 rounded-full bg-[#d5b45f] p-1 text-black shadow">
                                <CheckCircle2 className="h-3 w-3" />
                              </div>
                            )}
                          </div>
                          <div className="p-2 bg-[#0e1017]">
                            <p className="text-[11px] font-medium text-white truncate">
                              {preset.label}
                            </p>
                            <p className="text-[9px] text-[#d5b45f]">{preset.category}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Input & Live Preview */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
                  <div className="relative flex-1 w-full">
                    <input
                      type="url"
                      value={formData.coverImage}
                      onChange={(e) => setFormData({ ...formData, coverImage: e.target.value })}
                      placeholder="https://example.com/image.jpg"
                      className="w-full rounded-xl border border-white/15 bg-[#14161f] px-3.5 py-2.5 text-xs text-white placeholder-zinc-500 focus:border-[#d5b45f] focus:outline-none"
                    />
                  </div>

                  {formData.coverImage && (
                    <div className="relative h-12 w-24 rounded-lg overflow-hidden border border-white/20 shrink-0 bg-black">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={formData.coverImage}
                        alt="Preview"
                        className="h-full w-full object-cover"
                        onError={(e) => {
                          e.target.style.display = "none";
                        }}
                      />
                    </div>
                  )}
                </div>
              </div>

              {/* Short Excerpt */}
              <div>
                <label className="block text-xs uppercase tracking-wider text-zinc-400 font-semibold mb-1.5">
                  Short Excerpt / Hook (Summarizes the article for cards & search engines)
                </label>
                <textarea
                  rows={2}
                  value={formData.excerpt}
                  onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
                  placeholder="A compelling 1-2 sentence hook highlighting the prime commercial advantages and payment ease..."
                  className="w-full rounded-xl border border-white/15 bg-[#14161f] px-3.5 py-2.5 text-xs text-white placeholder-zinc-500 focus:border-[#d5b45f] focus:outline-none leading-relaxed"
                />
              </div>

              {/* Article Content Editor with Toolbar */}
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <label className="block text-xs uppercase tracking-wider text-zinc-400 font-semibold">
                    Article Body Content *
                  </label>

                  {/* Write vs Preview Mode Toggle */}
                  <div className="flex items-center rounded-lg border border-white/10 bg-[#12141c] p-0.5">
                    <button
                      type="button"
                      onClick={() => setEditorMode("write")}
                      className={`flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition cursor-pointer ${
                        editorMode === "write"
                          ? "bg-[#d5b45f] text-black font-semibold"
                          : "text-zinc-400 hover:text-white"
                      }`}
                    >
                      <Edit3 className="h-3 w-3" />
                      <span>Write / HTML</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditorMode("preview")}
                      className={`flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition cursor-pointer ${
                        editorMode === "preview"
                          ? "bg-[#d5b45f] text-black font-semibold"
                          : "text-zinc-400 hover:text-white"
                      }`}
                    >
                      <Eye className="h-3 w-3" />
                      <span>Live Preview</span>
                    </button>
                  </div>
                </div>

                {editorMode === "write" ? (
                  <div className="space-y-2">
                    {/* Quick Formatting Toolbar */}
                    <div className="flex flex-wrap items-center gap-1 rounded-xl border border-white/10 bg-[#12141d] p-1.5">
                      <button
                        type="button"
                        onClick={() => insertFormatting("<h2>", "</h2>", "Section Heading")}
                        className="rounded-lg p-1.5 text-zinc-300 hover:bg-white/10 hover:text-[#d5b45f] transition cursor-pointer"
                        title="Heading 2"
                      >
                        <Heading2 className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => insertFormatting("<h3>", "</h3>", "Subheading")}
                        className="rounded-lg p-1.5 text-zinc-300 hover:bg-white/10 hover:text-[#d5b45f] transition cursor-pointer"
                        title="Heading 3"
                      >
                        <Heading3 className="h-4 w-4" />
                      </button>
                      <span className="h-4 w-px bg-white/10 mx-0.5" />
                      <button
                        type="button"
                        onClick={() => insertFormatting("<strong>", "</strong>", "bold text")}
                        className="rounded-lg p-1.5 text-zinc-300 hover:bg-white/10 hover:text-[#d5b45f] transition cursor-pointer"
                        title="Bold"
                      >
                        <Bold className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => insertFormatting("<em>", "</em>", "italic text")}
                        className="rounded-lg p-1.5 text-zinc-300 hover:bg-white/10 hover:text-[#d5b45f] transition cursor-pointer"
                        title="Italic"
                      >
                        <Italic className="h-4 w-4" />
                      </button>
                      <span className="h-4 w-px bg-white/10 mx-0.5" />
                      <button
                        type="button"
                        onClick={() =>
                          insertFormatting(
                            "<ul>\n  <li>",
                            "</li>\n  <li>Second key point</li>\n</ul>",
                            "First key point"
                          )
                        }
                        className="rounded-lg p-1.5 text-zinc-300 hover:bg-white/10 hover:text-[#d5b45f] transition cursor-pointer"
                        title="Bullet List"
                      >
                        <List className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          insertFormatting(
                            "<ol>\n  <li>",
                            "</li>\n  <li>Step two</li>\n</ol>",
                            "Step one"
                          )
                        }
                        className="rounded-lg p-1.5 text-zinc-300 hover:bg-white/10 hover:text-[#d5b45f] transition cursor-pointer"
                        title="Numbered List"
                      >
                        <ListOrdered className="h-4 w-4" />
                      </button>
                      <span className="h-4 w-px bg-white/10 mx-0.5" />
                      <button
                        type="button"
                        onClick={() =>
                          insertFormatting("<blockquote><p>“", "”</p></blockquote>", "Notable executive quote")
                        }
                        className="rounded-lg p-1.5 text-zinc-300 hover:bg-white/10 hover:text-[#d5b45f] transition cursor-pointer"
                        title="Blockquote"
                      >
                        <Quote className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          insertFormatting(
                            `<div class="callout-box bg-[#d5b45f]/10 border border-[#d5b45f]/30 rounded-xl p-4 my-4"><strong class="text-[#d5b45f] block mb-1">💡 Investor Tip:</strong> `,
                            `</div>`,
                            "Units facing the central boulevard command 25% higher rental premiums."
                          )
                        }
                        className="rounded-lg px-2 py-1 text-xs text-[#d5b45f] hover:bg-[#d5b45f]/20 font-medium transition cursor-pointer"
                        title="Callout Box"
                      >
                        + Tip Box
                      </button>
                    </div>

                    <textarea
                      ref={textareaRef}
                      rows={12}
                      required
                      value={formData.content}
                      onChange={handleContentChange}
                      placeholder="Write your article in HTML or rich text..."
                      className="w-full rounded-2xl border border-white/15 bg-[#14161f] p-4 text-xs sm:text-sm text-zinc-100 font-mono leading-relaxed placeholder-zinc-500 focus:border-[#d5b45f] focus:outline-none focus:ring-1 focus:ring-[#d5b45f]"
                    />
                  </div>
                ) : (
                  /* Live Styled Preview */
                  <div className="rounded-2xl border border-white/15 bg-[#0a0b0e] p-6 max-h-[380px] overflow-y-auto">
                    <div className="prose prose-invert max-w-none space-y-4 text-xs sm:text-sm text-zinc-200 leading-relaxed [&>h2]:text-lg [&>h2]:font-bold [&>h2]:text-white [&>h2]:mt-6 [&>h2]:mb-2 [&>h3]:text-base [&>h3]:font-semibold [&>h3]:text-[#d5b45f] [&>h3]:mt-4 [&>h3]:mb-1 [&>p]:mb-3 [&>ul]:list-disc [&>ul]:pl-5 [&>ul]:space-y-1.5 [&>ol]:list-decimal [&>ol]:pl-5 [&>ol]:space-y-1.5 [&>blockquote]:border-l-2 [&>blockquote]:border-[#d5b45f] [&>blockquote]:pl-4 [&>blockquote]:italic [&>blockquote]:text-zinc-400 [&>blockquote]:my-4">
                      <div dangerouslySetInnerHTML={{ __html: formData.content || "<p class='text-zinc-500 italic'>No content written yet.</p>" }} />
                    </div>
                  </div>
                )}
              </div>

              {/* Author Info & Tags Row */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-white/10 pt-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-zinc-400 font-medium mb-1">
                    Author Display Name
                  </label>
                  <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-[#14161f] px-3 py-2 text-xs text-white">
                    <User className="h-3.5 w-3.5 text-zinc-400" />
                    <input
                      type="text"
                      value={formData.authorName}
                      onChange={(e) => setFormData({ ...formData, authorName: e.target.value })}
                      placeholder="e.g. SBD Editorial Team"
                      className="w-full bg-transparent focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-zinc-400 font-medium mb-1">
                    Author Title / Role
                  </label>
                  <input
                    type="text"
                    value={formData.authorRole}
                    onChange={(e) => setFormData({ ...formData, authorRole: e.target.value })}
                    placeholder="e.g. Commercial Analyst"
                    className="w-full rounded-xl border border-white/10 bg-[#14161f] px-3 py-2 text-xs text-white focus:border-[#d5b45f] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-zinc-400 font-medium mb-1">
                    Tags (Comma Separated)
                  </label>
                  <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-[#14161f] px-3 py-2 text-xs text-white">
                    <Tag className="h-3.5 w-3.5 text-zinc-400" />
                    <input
                      type="text"
                      value={formData.tags}
                      onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                      placeholder="Gulberg, Investment, Shops"
                      className="w-full bg-transparent focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ================================================================ */}
          {/* TAB 2: SEO & SEARCH PREVIEW */}
          {/* ================================================================ */}
          {activeTab === "seo" && (
            <div className="space-y-6">
              {/* Google Search Simulation Card */}
              <div className="rounded-2xl border border-white/15 bg-[#12141c] p-5 shadow-inner">
                <div className="flex items-center justify-between mb-3 text-xs text-zinc-400">
                  <span className="font-semibold uppercase tracking-wider flex items-center gap-1.5 text-[#d5b45f]">
                    <Search className="h-3.5 w-3.5" />
                    Google SERP Preview Simulation
                  </span>
                  <span>How your article appears on search engines</span>
                </div>

                <div className="rounded-xl bg-[#202124] p-4 text-left font-sans">
                  <div className="flex items-center gap-2 text-xs text-[#dadce0] mb-1">
                    <div className="h-4 w-4 rounded-full bg-[#d5b45f] flex items-center justify-center text-[9px] font-bold text-black">
                      S
                    </div>
                    <span className="text-[11px] text-[#bdc1c6]">
                      sbdcommercialavenue.com › blogs › {formData.slug || "article-slug"}
                    </span>
                  </div>
                  <h4 className="text-base text-[#8ab4f8] font-normal hover:underline cursor-pointer truncate">
                    {formData.metaTitle || formData.title || "Article Title - SBD Commercial Avenue"}
                  </h4>
                  <p className="text-xs text-[#bdc1c6] mt-1 line-clamp-2 leading-relaxed">
                    {formData.metaDescription ||
                      formData.excerpt ||
                      "Discover high-yield commercial investment opportunities at SBD Commercial Avenue in Gulberg Greens Islamabad. Explore units and payment plans..."}
                  </p>
                </div>
              </div>

              {/* Meta Title */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-xs uppercase tracking-wider text-zinc-400 font-semibold">
                    SEO Meta Title
                  </label>
                  <span
                    className={`text-[11px] ${
                      (formData.metaTitle || formData.title).length > 60
                        ? "text-amber-400"
                        : "text-zinc-500"
                    }`}
                  >
                    {(formData.metaTitle || formData.title).length} / 60 characters
                  </span>
                </div>
                <input
                  type="text"
                  value={formData.metaTitle}
                  onChange={(e) => setFormData({ ...formData, metaTitle: e.target.value })}
                  placeholder="Primary search title with brand suffix (e.g. | SBD Commercial Avenue)"
                  className="w-full rounded-xl border border-white/15 bg-[#14161f] px-3.5 py-2.5 text-xs text-white placeholder-zinc-500 focus:border-[#d5b45f] focus:outline-none"
                />
              </div>

              {/* Meta Description */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-xs uppercase tracking-wider text-zinc-400 font-semibold">
                    SEO Meta Description
                  </label>
                  <span
                    className={`text-[11px] ${
                      (formData.metaDescription || formData.excerpt).length > 160
                        ? "text-amber-400"
                        : "text-zinc-500"
                    }`}
                  >
                    {(formData.metaDescription || formData.excerpt).length} / 160 characters
                  </span>
                </div>
                <textarea
                  rows={3}
                  value={formData.metaDescription}
                  onChange={(e) => setFormData({ ...formData, metaDescription: e.target.value })}
                  placeholder="Brief overview crafted to attract high click-through rates from property buyers and commercial investors..."
                  className="w-full rounded-xl border border-white/15 bg-[#14161f] px-3.5 py-2.5 text-xs text-white placeholder-zinc-500 focus:border-[#d5b45f] focus:outline-none leading-relaxed"
                />
              </div>

              {/* Focus Keywords */}
              <div>
                <label className="block text-xs uppercase tracking-wider text-zinc-400 font-semibold mb-1.5">
                  Focus Target Keywords (Comma Separated)
                </label>
                <input
                  type="text"
                  value={formData.keywords}
                  onChange={(e) => setFormData({ ...formData, keywords: e.target.value })}
                  placeholder="Gulberg Greens Islamabad, Commercial shops for sale, SBD Commercial Avenue, High ROI"
                  className="w-full rounded-xl border border-white/15 bg-[#14161f] px-3.5 py-2.5 text-xs text-white placeholder-zinc-500 focus:border-[#d5b45f] focus:outline-none"
                />
              </div>
            </div>
          )}

          {/* Footer Actions */}
          <div className="border-t border-white/10 pt-4 flex items-center justify-between">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 px-5 py-2.5 text-xs text-zinc-300 hover:text-white transition cursor-pointer"
            >
              Cancel
            </button>

            <div className="flex items-center gap-3">
              {formData.status === "Draft" ? (
                <button
                  type="button"
                  onClick={() => {
                    setFormData({ ...formData, status: "Published" });
                  }}
                  className="text-xs text-emerald-400 hover:underline cursor-pointer"
                >
                  Ready to Publish?
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setFormData({ ...formData, status: "Draft" });
                  }}
                  className="text-xs text-amber-400 hover:underline cursor-pointer"
                >
                  Switch back to Draft
                </button>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#d5b45f] to-[#b89542] hover:from-[#e2c374] hover:to-[#c8a44d] px-6 py-2.5 text-xs font-bold text-black shadow-lg shadow-[#d5b45f]/20 transition cursor-pointer disabled:opacity-50"
              >
                {isSubmitting ? (
                  <>
                    <div className="h-3.5 w-3.5 border-2 border-black border-t-transparent rounded-full animate-spin" />
                    <span>Saving Article...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="h-4 w-4" />
                    <span>{blogToEdit ? "Update Article" : "Save & Publish Article"}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
