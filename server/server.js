const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config({ path: ".env.local" });

const app = express();
const PORT = process.env.PORT || 5000;
const MONGODB_URI =
  process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/sbd_commercial_avenue";

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose
  .connect(MONGODB_URI)
  .then(() => {
    console.log("==================================================");
    console.log("🚀 SBD Commercial Avenue - Node.js Express Server");
    console.log(`✅ MongoDB Connected to: ${MONGODB_URI}`);
    console.log(`📡 Listening on: http://localhost:${PORT}`);
    console.log("==================================================");
  })
  .catch((err) => {
    console.error("❌ MongoDB Connection Error:", err.message);
  });

// Inquiry Schema
const inquirySchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    phone: { type: String, required: true },
    email: { type: String, default: "" },
    unitType: { type: String, default: "General Inquiry" },
    unitSizeSqft: { type: Number },
    estimatedPricePKR: { type: Number },
    downPaymentPKR: { type: Number },
    monthlyInstallmentPKR: { type: Number },
    message: { type: String, default: "" },
    source: { type: String, default: "Direct API / Website" },
    status: { type: String, enum: ["New", "Contacted", "Closed"], default: "New" },
  },
  { timestamps: true }
);
const Inquiry = mongoose.models.Inquiry || mongoose.model("Inquiry", inquirySchema);

// Unit Schema
const unitSchema = new mongoose.Schema(
  {
    unitCode: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    category: { type: String, required: true },
    level: { type: String, required: true },
    sizeSqft: { type: Number, required: true },
    ratePerSqft: { type: Number, required: true },
    basePricePKR: { type: Number, required: true },
    isCorner: { type: Boolean, default: false },
    cornerChargesPKR: { type: Number, default: 0 },
    totalPricePKR: { type: Number, required: true },
    paymentPlanType: { type: String, default: "2-Year Installment Plan" },
    status: { type: String, default: "Available" },
  },
  { timestamps: true }
);
const Unit = mongoose.models.Unit || mongoose.model("Unit", unitSchema);

// Download Schema
const downloadSchema = new mongoose.Schema(
  {
    docName: { type: String, required: true },
    docType: { type: String, required: true },
    ipAddress: { type: String, default: "Anonymous" },
    userAgent: { type: String, default: "" },
  },
  { timestamps: true }
);
const Download = mongoose.models.Download || mongoose.model("Download", downloadSchema);

// Routes
// 1. Health & Status
app.get("/api/health", (req, res) => {
  res.json({
    status: "success",
    message: "SBD Commercial Avenue Node.js & MongoDB Server is Healthy",
    database: {
      status: mongoose.connection.readyState === 1 ? "connected" : "disconnected",
      name: mongoose.connection.name,
      host: mongoose.connection.host,
    },
    timestamp: new Date().toISOString(),
  });
});

// 2. Inquiries
app.get("/api/inquiries", async (req, res) => {
  try {
    const list = await Inquiry.find().sort({ createdAt: -1 });
    res.json({ status: "success", count: list.length, data: list });
  } catch (err) {
    res.status(500).json({ status: "error", message: err.message });
  }
});

app.post("/api/inquiries", async (req, res) => {
  try {
    const item = await Inquiry.create(req.body);
    res.status(201).json({ status: "success", message: "Inquiry saved to MongoDB", data: item });
  } catch (err) {
    res.status(400).json({ status: "error", message: err.message });
  }
});

// 3. Units Inventory
app.get("/api/units", async (req, res) => {
  try {
    const units = await Unit.find().sort({ level: 1, unitCode: 1 });
    res.json({ status: "success", count: units.length, data: units });
  } catch (err) {
    res.status(500).json({ status: "error", message: err.message });
  }
});

// 4. Downloads Tracking
app.post("/api/downloads", async (req, res) => {
  try {
    const rec = await Download.create({
      docName: req.body.docName || "SBD-FLOOR-PLAN_compressed.pdf",
      docType: req.body.docType || "Floor Plans Blueprints",
      ipAddress: req.ip,
      userAgent: req.get("User-Agent") || "",
    });
    res.status(201).json({ status: "success", data: rec });
  } catch (err) {
    res.status(400).json({ status: "error", message: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
