import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/mongodb";
import AdminUser from "@/models/AdminUser";
import { hashPassword } from "@/lib/auth";

// GET: Retrieve all registered admin/editor users
export async function GET(request) {
  try {
    await connectToDatabase();

    const users = await AdminUser.find()
      .select("-passwordHash -salt")
      .sort({ createdAt: -1 });

    return NextResponse.json({
      status: "success",
      count: users.length,
      data: users,
    });
  } catch (error) {
    console.error("GET /api/admin/users error:", error);
    return NextResponse.json(
      { status: "error", message: "Failed to fetch users", error: error.message },
      { status: 500 }
    );
  }
}

// POST: Create a new user (Blog Editor or Super Admin)
export async function POST(request) {
  try {
    await connectToDatabase();

    const body = await request.json();
    const { username, displayName, password, email, role, createdBy } = body;

    const cleanUsername = (username || "").trim().toLowerCase();
    const cleanDisplayName = (displayName || "").trim();
    const cleanPassword = (password || "").trim();

    if (!cleanUsername || cleanUsername.length < 3) {
      return NextResponse.json(
        { status: "fail", message: "Username must be at least 3 characters long" },
        { status: 400 }
      );
    }

    if (!/^[a-z0-9_-]+$/.test(cleanUsername)) {
      return NextResponse.json(
        {
          status: "fail",
          message: "Username can only contain lowercase letters, numbers, hyphens, and underscores",
        },
        { status: 400 }
      );
    }

    if (!cleanDisplayName) {
      return NextResponse.json(
        { status: "fail", message: "Display name is required (e.g. Writer Name)" },
        { status: 400 }
      );
    }

    if (!cleanPassword || cleanPassword.length < 6) {
      return NextResponse.json(
        { status: "fail", message: "Password must be at least 6 characters long" },
        { status: 400 }
      );
    }

    // Check if username already exists
    const existing = await AdminUser.findOne({ username: cleanUsername });
    if (existing) {
      return NextResponse.json(
        { status: "fail", message: `Username "${cleanUsername}" is already taken` },
        { status: 409 }
      );
    }

    // Hash the password securely
    const { hash, salt } = hashPassword(cleanPassword);

    const newUser = await AdminUser.create({
      username: cleanUsername,
      displayName: cleanDisplayName,
      email: (email || "").trim().toLowerCase(),
      passwordHash: hash,
      salt: salt,
      role: role === "super_admin" ? "super_admin" : "blog_editor",
      status: "active",
      createdBy: createdBy || "Super Admin",
    });

    const safeUser = {
      _id: newUser._id,
      username: newUser.username,
      displayName: newUser.displayName,
      email: newUser.email,
      role: newUser.role,
      status: newUser.status,
      createdBy: newUser.createdBy,
      createdAt: newUser.createdAt,
    };

    return NextResponse.json(
      {
        status: "success",
        message: `User "${newUser.username}" created successfully with role [${newUser.role}]`,
        data: safeUser,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/admin/users error:", error);
    return NextResponse.json(
      { status: "error", message: "Failed to create user", error: error.message },
      { status: 500 }
    );
  }
}

// PATCH: Update user status or reset password
export async function PATCH(request) {
  try {
    await connectToDatabase();

    const body = await request.json();
    const { id, status, newPassword, displayName } = body;

    if (!id) {
      return NextResponse.json(
        { status: "fail", message: "User ID is required" },
        { status: 400 }
      );
    }

    const updates = {};
    if (status && ["active", "inactive"].includes(status)) {
      updates.status = status;
    }
    if (displayName) {
      updates.displayName = displayName.trim();
    }
    if (newPassword && newPassword.trim().length >= 6) {
      const { hash, salt } = hashPassword(newPassword.trim());
      updates.passwordHash = hash;
      updates.salt = salt;
    }

    const updatedUser = await AdminUser.findByIdAndUpdate(
      id,
      { $set: updates },
      { new: true }
    ).select("-passwordHash -salt");

    if (!updatedUser) {
      return NextResponse.json(
        { status: "fail", message: "User not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      status: "success",
      message: "User updated successfully",
      data: updatedUser,
    });
  } catch (error) {
    console.error("PATCH /api/admin/users error:", error);
    return NextResponse.json(
      { status: "error", message: "Failed to update user", error: error.message },
      { status: 500 }
    );
  }
}

// DELETE: Delete user account
export async function DELETE(request) {
  try {
    await connectToDatabase();

    const { searchParams } = new URL(request.url);
    let id = searchParams.get("id");

    if (!id) {
      return NextResponse.json(
        { status: "fail", message: "User ID is required" },
        { status: 400 }
      );
    }

    const deletedUser = await AdminUser.findByIdAndDelete(id);

    if (!deletedUser) {
      return NextResponse.json(
        { status: "fail", message: "User not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      status: "success",
      message: `User "${deletedUser.username}" removed successfully`,
    });
  } catch (error) {
    console.error("DELETE /api/admin/users error:", error);
    return NextResponse.json(
      { status: "error", message: "Failed to delete user", error: error.message },
      { status: 500 }
    );
  }
}
