import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/mongodb";
import Unit from "@/models/Unit";

const INITIAL_UNITS = [
  // Commercial Shops
  {
    unitCode: "G-SH-01",
    title: "Ground Floor Premium Main Front Shop",
    category: "Commercial Retail",
    level: "Ground G",
    sizeSqft: 285,
    ratePerSqft: 70000,
    basePricePKR: 19950000,
    isCorner: true,
    cornerChargesPKR: 1000000,
    totalPricePKR: 20950000,
    paymentPlanType: "2-Year Installment Plan",
    status: "Available",
  },
  {
    unitCode: "G-SH-05",
    title: "Ground Floor Corridor Brand Outlet",
    category: "Commercial Retail",
    level: "Ground G",
    sizeSqft: 240,
    ratePerSqft: 70000,
    basePricePKR: 16800000,
    isCorner: false,
    cornerChargesPKR: 0,
    totalPricePKR: 16800000,
    paymentPlanType: "2-Year Installment Plan",
    status: "Available",
  },
  {
    unitCode: "B1-SH-02",
    title: "Lower Ground Anchor Mart Space",
    category: "Commercial Retail",
    level: "Basement B1",
    sizeSqft: 450,
    ratePerSqft: 45000,
    basePricePKR: 20250000,
    isCorner: false,
    cornerChargesPKR: 0,
    totalPricePKR: 20250000,
    paymentPlanType: "2-Year Installment Plan",
    status: "Available",
  },
  {
    unitCode: "F1-SH-12",
    title: "First Floor Fashion & Tech Showroom",
    category: "Commercial Retail",
    level: "Floor 1",
    sizeSqft: 320,
    ratePerSqft: 38000,
    basePricePKR: 12160000,
    isCorner: true,
    cornerChargesPKR: 1000000,
    totalPricePKR: 13160000,
    paymentPlanType: "2-Year Installment Plan",
    status: "Available",
  },
  // Executive Luxury Apartments
  {
    unitCode: "F1-APT-117",
    title: "1-Bed Standard Luxury Apartment",
    category: "Executive Apartment",
    level: "Floor 1",
    sizeSqft: 1048,
    ratePerSqft: 18000,
    basePricePKR: 18864000,
    isCorner: false,
    cornerChargesPKR: 0,
    totalPricePKR: 18864000,
    paymentPlanType: "2-Year Installment Plan",
    status: "Available",
  },
  {
    unitCode: "F1-APT-118",
    title: "1-Bed Corner Dual-Aspect Apartment",
    category: "Executive Apartment",
    level: "Floor 1",
    sizeSqft: 1066,
    ratePerSqft: 18000,
    basePricePKR: 19188000,
    isCorner: true,
    cornerChargesPKR: 1918800,
    totalPricePKR: 21106800,
    paymentPlanType: "2-Year Installment Plan",
    status: "Available",
  },
  {
    unitCode: "F1-APT-104",
    title: "2-Bed Grand Executive Suite",
    category: "Executive Apartment",
    level: "Floor 1",
    sizeSqft: 1788,
    ratePerSqft: 18000,
    basePricePKR: 32184000,
    isCorner: false,
    cornerChargesPKR: 0,
    totalPricePKR: 32184000,
    paymentPlanType: "2-Year Installment Plan",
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
