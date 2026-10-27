import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/mongodb";
import Unit from "@/models/Unit";

const INITIAL_UNITS = [
  // Commercial Shops (80,000 Per Sqft)
  {
    unitCode: "G-SH-01",
    title: "Ground Floor Premium Main Front Shop",
    category: "Commercial Retail",
    level: "Ground G",
    sizeSqft: 285,
    ratePerSqft: 80000,
    basePricePKR: 22800000,
    isCorner: true,
    cornerChargesPKR: 2280000,
    totalPricePKR: 25080000,
    paymentPlanType: "30% Down Payment • 70% at Possession",
    status: "Available",
  },
  {
    unitCode: "G-SH-05",
    title: "Ground Floor Corridor Brand Outlet",
    category: "Commercial Retail",
    level: "Ground G",
    sizeSqft: 240,
    ratePerSqft: 80000,
    basePricePKR: 19200000,
    isCorner: false,
    cornerChargesPKR: 0,
    totalPricePKR: 19200000,
    paymentPlanType: "30% Down Payment • 70% at Possession",
    status: "Available",
  },
  {
    unitCode: "G-SH-09",
    title: "Main Boulevard Anchor Showroom Space",
    category: "Commercial Retail",
    level: "Ground G",
    sizeSqft: 450,
    ratePerSqft: 80000,
    basePricePKR: 36000000,
    isCorner: true,
    cornerChargesPKR: 3600000,
    totalPricePKR: 39600000,
    paymentPlanType: "30% Down Payment • 70% at Possession",
    status: "Available",
  },
  // Executive Luxury Apartments (20,000 Per Sqft Standard / 25,000 Per Sqft Furnished)
  {
    unitCode: "F1-APT-102",
    title: "1-Bed Standard Luxury Apartment",
    category: "Executive Apartment",
    level: "Floor 1",
    sizeSqft: 1048.82,
    ratePerSqft: 20000,
    basePricePKR: 20976400,
    isCorner: false,
    cornerChargesPKR: 0,
    totalPricePKR: 20976400,
    paymentPlanType: "30% Down Payment • 70% at Possession",
    status: "Available",
  },
  {
    unitCode: "F1-APT-102F",
    title: "1-Bed Furnished Luxury Apartment",
    category: "Executive Apartment (Furnished)",
    level: "Floor 1",
    sizeSqft: 1048.82,
    ratePerSqft: 25000,
    basePricePKR: 26220500,
    isCorner: false,
    cornerChargesPKR: 0,
    totalPricePKR: 26220500,
    paymentPlanType: "30% Down Payment • 70% at Possession",
    status: "Available",
  },
  {
    unitCode: "F1-APT-115",
    title: "2-Bed Grand Executive Suite",
    category: "Executive Apartment",
    level: "Floor 1",
    sizeSqft: 1758.16,
    ratePerSqft: 20000,
    basePricePKR: 35163200,
    isCorner: false,
    cornerChargesPKR: 0,
    totalPricePKR: 35163200,
    paymentPlanType: "30% Down Payment • 70% at Possession",
    status: "Available",
  },
  {
    unitCode: "F1-APT-115F",
    title: "2-Bed Furnished Grand Suite",
    category: "Executive Apartment (Furnished)",
    level: "Floor 1",
    sizeSqft: 1758.16,
    ratePerSqft: 25000,
    basePricePKR: 43954000,
    isCorner: false,
    cornerChargesPKR: 0,
    totalPricePKR: 43954000,
    paymentPlanType: "30% Down Payment • 70% at Possession",
    status: "Available",
  },
];

export async function GET(request) {
  try {
    await connectToDatabase();

    const { searchParams } = new URL(request.url);
    const category = searchParams.get("category");
    const level = searchParams.get("level");
    const status = searchParams.get("status");

    let count = await Unit.countDocuments();
    if (count === 0) {
      // Auto-seed initial official units if empty
      await Unit.insertMany(INITIAL_UNITS);
      console.log("Seeded initial inventory units into MongoDB");
    }

    const query = {};
    if (category) query.category = category;
    if (level) query.level = level;
    if (status) query.status = status;

    const units = await Unit.find(query).sort({ level: 1, unitCode: 1 });

    return NextResponse.json({
      status: "success",
      count: units.length,
      data: units,
    });
  } catch (error) {
    console.error("API /api/units GET error:", error);
    return NextResponse.json(
      {
        status: "error",
        message: "Failed to fetch units from database",
        error: error.message,
      },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    await connectToDatabase();
    const body = await request.json();

    const newUnit = await Unit.create(body);

    return NextResponse.json(
      {
        status: "success",
        message: "Unit added to inventory",
        data: newUnit,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("API /api/units POST error:", error);
    return NextResponse.json(
      {
        status: "error",
        message: "Failed to create unit",
        error: error.message,
      },
      { status: 500 }
    );
  }
}
