import mongoose from "mongoose";

const InquirySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Customer name is required"],
      trim: true,
      maxlength: [100, "Name cannot exceed 100 characters"],
    },
    phone: {
      type: String,
      required: [true, "Phone number is required"],
      trim: true,
    },
    email: {
      type: String,
      trim: true,
      lowercase: true,
      default: "",
    },
    unitType: {
      type: String,
      default: "General Inquiry",
      trim: true,
    },
    unitSizeSqft: {
      type: Number,
      default: null,
    },
    estimatedPricePKR: {
      type: Number,
      default: null,
    },
    downPaymentPKR: {
      type: Number,
      default: null,
    },
    monthlyInstallmentPKR: {
      type: Number,
      default: null,
    },
    message: {
      type: String,
      trim: true,
      default: "",
    },
    source: {
      type: String,
      default: "Website Contact Form",
      trim: true,
    },
    status: {
      type: String,
      enum: ["New", "Contacted", "Follow Up", "Qualified", "Booked", "Closed"],
      default: "New",
    },
  },
  {
    timestamps: true,
  }
);

// Clear model cache in development to ensure schema updates reflect immediately
if (mongoose.models && mongoose.models.Inquiry) {
  delete mongoose.models.Inquiry;
}

export default mongoose.model("Inquiry", InquirySchema);
