import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/mongodb";
import mongoose from "mongoose";

export async function GET() {
  try {
    await connectToDatabase();
    const isConnected = mongoose.connection.readyState === 1;

    return NextResponse.json({
      status: "success",
      message: "SBD Commercial Avenue Node.js Backend & MongoDB connection active",
      database: {
        status: isConnected ? "connected" : "disconnected",
        name: mongoose.connection.name || "sbd_commercial_avenue",
        host: mongoose.connection.host || "127.0.0.1",
      },
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    return NextResponse.json(
      {
        status: "error",
        message: "Failed to connect to MongoDB",
        error: error.message,
        tip: "Ensure MongoDB service is running (e.g. 'net start MongoDB' or use MongoDB Atlas URI in .env.local)",
      },
      { status: 500 }
    );
  }
}
