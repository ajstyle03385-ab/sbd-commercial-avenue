import mongoose from "mongoose";

const BlogSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Blog title is required"],
      trim: true,
      maxlength: [200, "Title cannot exceed 200 characters"],
    },
    slug: {
      type: String,
      required: [true, "Slug is required"],
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    excerpt: {
      type: String,
      trim: true,
      maxlength: [400, "Excerpt cannot exceed 400 characters"],
      default: "",
    },
    content: {
      type: String,
      required: [true, "Blog content is required"],
    },
    coverImage: {
      type: String,
      default: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80",
      trim: true,
    },
    coverImageAlt: {
      type: String,
      default: "SBD Commercial Avenue Islamabad",
      trim: true,
    },
    category: {
      type: String,
      default: "Commercial Real Estate",
      trim: true,
      index: true,
    },
    tags: {
      type: [String],
      default: ["Islamabad Real Estate", "SBD Commercial Avenue", "Investment"],
    },
    author: {
      name: {
        type: String,
        default: "SBD Editorial Team",
        trim: true,
      },
      role: {
        type: String,
        default: "Property Analyst",
        trim: true,
      },
      avatar: {
        type: String,
        default: "",
      },
    },
    status: {
      type: String,
      enum: ["Draft", "Published", "Archived"],
      default: "Draft",
      index: true,
    },
    isFeatured: {
      type: Boolean,
      default: false,
      index: true,
    },
    readTime: {
      type: String,
      default: "3 min read",
      trim: true,
    },
    views: {
      type: Number,
      default: 0,
    },
    seo: {
      metaTitle: {
        type: String,
        default: "",
        trim: true,
      },
      metaDescription: {
        type: String,
        default: "",
        trim: true,
      },
      keywords: {
        type: [String],
        default: [],
      },
    },
    authorUser: {
      type: String,
      default: "admin",
      trim: true,
    },
    publishedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

// Auto-calculate read time if empty
BlogSchema.pre("save", function () {
  if (!this.readTime && this.content) {
    const wordCount = this.content.replace(/<[^>]*>/g, "").split(/\s+/).length;
    const minutes = Math.max(1, Math.ceil(wordCount / 200));
    this.readTime = `${minutes} min read`;
  }
  if (this.status === "Published" && !this.publishedAt) {
    this.publishedAt = new Date();
  }
});

// Clear model cache in dev for hot-reloads
if (mongoose.models && mongoose.models.Blog) {
  delete mongoose.models.Blog;
}

export default mongoose.model("Blog", BlogSchema);
