import mongoose from "mongoose";

const UnitSchema = new mongoose.Schema(
  {
    unitCode: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    category: {
      type: String,
      enum: ["Commercial Retail", "Executive Apartment"],
      required: true,
    },
    level: {
      type: String,
      enum: ["Basement B1", "Ground G", "Mezzanine M", "Floor 1", "Floor 2", "Floor 3", "Floor 4", "Floor 5", "Floor 6", "Floor 7", "Rooftop Top"],
      required: true,
    },
    sizeSqft: {
      type: Number,
      required: true,
    },
    ratePerSqft: {
      type: Number,
      required: true,
    },
    basePricePKR: {
      type: Number,
      required: true,
    },
    isCorner: {
      type: Boolean,
      default: false,
    },
    cornerChargesPKR: {
      type: Number,
      default: 0,
    },
    totalPricePKR: {
      type: Number,
      required: true,
    },
    paymentPlanType: {
      type: String,
      enum: ["Cash Only", "2-Year Installment Plan"],
      default: "2-Year Installment Plan",
    },
    status: {
      type: String,
      enum: ["Available", "Reserved", "Sold Out"],
      default: "Available",
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.models.Unit || mongoose.model("Unit", UnitSchema);
