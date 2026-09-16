import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/mongodb";
import Inquiry from "@/models/Inquiry";

export async function POST(request) {
  try {
    await connectToDatabase();

    const body = await request.json();
    const {
      name,
      phone,
      email,
      unitType,
      unitSizeSqft,
      estimatedPricePKR,
      downPaymentPKR,
      monthlyInstallmentPKR,
      message,
      source,
      status,
    } = body;

    if (!name || !phone) {
      return NextResponse.json(
        { status: "fail", message: "Customer name and phone number are required" },
        { status: 400 }
      );
    }

    const newInquiry = await Inquiry.create({
      name: name.trim(),
      phone: phone.trim(),
      email: email ? email.trim() : "",
      unitType: unitType || "General Inquiry",
      unitSizeSqft: unitSizeSqft || null,
      estimatedPricePKR: estimatedPricePKR || null,
      downPaymentPKR: downPaymentPKR || null,
      monthlyInstallmentPKR: monthlyInstallmentPKR || null,
      message: message ? message.trim() : "",
      source: source || "Website Contact Form",
      status: status || "New",
    });

    return NextResponse.json(
      {
        status: "success",
        message: "Inquiry successfully recorded in MongoDB",
        data: newInquiry,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("API /api/inquiries error:", error);
    return NextResponse.json(
      {
        status: "error",
        message: "Failed to submit inquiry",
        error: error.message,
      },
      { status: 500 }
    );
  }
}

export async function GET(request) {
  try {
    await connectToDatabase();

    const { searchParams } = new URL(request.url);
    const limit = parseInt(searchParams.get("limit") || "200", 10);
    const status = searchParams.get("status");
    const search = searchParams.get("search");

    let query = {};
    if (status && status !== "All") {
      query.status = status;
    }

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: "i" } },
        { phone: { $regex: search, $options: "i" } },
        { email: { $regex: search, $options: "i" } },
        { unitType: { $regex: search, $options: "i" } },
      ];
    }

    const inquiries = await Inquiry.find(query).sort({ createdAt: -1 }).limit(limit);

    return NextResponse.json({
      status: "success",
      count: inquiries.length,
      data: inquiries,
    });
  } catch (error) {
    console.error("API /api/inquiries GET error:", error);
    return NextResponse.json(
      {
        status: "error",
        message: "Failed to fetch inquiries",
        error: error.message,
      },
      { status: 500 }
    );
  }
}

export async function PATCH(request) {
  try {
    await connectToDatabase();

    const body = await request.json();
    const { id, status, notes } = body;

    if (!id) {
      return NextResponse.json(
        { status: "fail", message: "Inquiry ID is required" },
        { status: 400 }
      );
    }

    const updateFields = {};
    if (status) updateFields.status = status;
    if (notes !== undefined) updateFields.notes = notes;

    const updatedInquiry = await Inquiry.findByIdAndUpdate(
      id,
      { $set: updateFields },
      { new: true }
    );

    if (!updatedInquiry) {
      return NextResponse.json(
        { status: "fail", message: "Inquiry not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      status: "success",
      message: "Inquiry updated successfully",
      data: updatedInquiry,
    });
  } catch (error) {
    console.error("API /api/inquiries PATCH error:", error);
    return NextResponse.json(
      {
        status: "error",
        message: "Failed to update inquiry",
        error: error.message,
      },
      { status: 500 }
    );
  }
}

export async function DELETE(request) {
  try {
    await connectToDatabase();

    const { searchParams } = new URL(request.url);
    let id = searchParams.get("id");

    if (!id) {
      try {
        const body = await request.json();
        id = body?.id;
      } catch (e) {
        // body may be empty for DELETE query params
      }
    }

    if (!id) {
      return NextResponse.json(
        { status: "fail", message: "Inquiry ID is required for deletion" },
        { status: 400 }
      );
    }

    const deletedInquiry = await Inquiry.findByIdAndDelete(id);

    if (!deletedInquiry) {
      return NextResponse.json(
        { status: "fail", message: "Inquiry not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      status: "success",
      message: "Inquiry deleted successfully",
      data: deletedInquiry,
    });
  } catch (error) {
    console.error("API /api/inquiries DELETE error:", error);
    return NextResponse.json(
      {
        status: "error",
        message: "Failed to delete inquiry",
        error: error.message,
      },
      { status: 500 }
    );
  }
}
