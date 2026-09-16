import mongoose from "mongoose";

const DownloadSchema = new mongoose.Schema(
  {
    docName: {
      type: String,
      required: true,
      enum: [
        "SBD-FLOOR-PLAN_compressed.pdf",
        "SBD Payment Plan.pdf",
        "SBD Commercial Avenue Payment Plan.pdf",
      ],
    },
    docType: {
      type: String,
      enum: ["Floor Plans Blueprints", "Payment Schedule & Pricing"],
      required: true,
    },
    ipAddress: {
      type: String,
      default: "Anonymous",
    },
    userAgent: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.models.Download || mongoose.model("Download", DownloadSchema);
