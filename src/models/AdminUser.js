import mongoose from "mongoose";

const AdminUserSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: [true, "Username is required"],
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    displayName: {
      type: String,
      required: [true, "Display Name is required"],
      trim: true,
    },
    email: {
      type: String,
      lowercase: true,
      trim: true,
      default: "",
    },
    passwordHash: {
      type: String,
      required: [true, "Password hash is required"],
    },
    salt: {
      type: String,
      required: [true, "Password salt is required"],
    },
    role: {
      type: String,
      enum: ["super_admin", "blog_editor"],
      default: "blog_editor",
      index: true,
    },
    status: {
      type: String,
      enum: ["active", "inactive"],
      default: "active",
      index: true,
    },
    createdBy: {
      type: String,
      default: "Super Admin",
    },
    lastLogin: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

// Clear model cache in dev for hot-reloads
if (mongoose.models && mongoose.models.AdminUser) {
  delete mongoose.models.AdminUser;
}

export default mongoose.model("AdminUser", AdminUserSchema);
