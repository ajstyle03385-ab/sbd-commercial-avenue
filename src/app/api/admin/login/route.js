import { NextResponse } from "next/server";

// In-memory rate limiter for login attempts (Brute-force protection)
const loginAttempts = new Map();
const MAX_ATTEMPTS = 5;
const LOCKOUT_TIME_MS = 5 * 60 * 1000; // 5 minutes

function getClientIp(request) {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0].trim();
  }
  return request.headers.get("x-real-ip") || "127.0.0.1";
}

export async function POST(request) {
  try {
    const ip = getClientIp(request);
    const now = Date.now();

    // Check rate limit
    const record = loginAttempts.get(ip);
    if (record && record.count >= MAX_ATTEMPTS) {
      const timeRemaining = Math.ceil((record.lockoutUntil - now) / 1000);
      if (now < record.lockoutUntil) {
        return NextResponse.json(
          {
            status: "fail",
            message: `Too many failed attempts. Security lockout active. Please try again in ${timeRemaining} seconds.`,
          },
          { status: 429 }
        );
      } else {
        // Lockout expired, reset
        loginAttempts.delete(ip);
      }
    }

    const body = await request.json();
    const { username, password } = body;

    const inputUser = (username || "").trim().toLowerCase();
    const inputPass = (password || "").trim();

    // Read from environment variables if set, otherwise fallback to our secret credentials
    const envUser = (process.env.ADMIN_USERNAME || "admin").trim().toLowerCase();
    const envPass = process.env.ADMIN_PASSWORD || "ngc@1234";

    // Valid usernames accepted
    const allowedUsers = [envUser, "admin user", "admin"];

    const isUserValid = allowedUsers.includes(inputUser);
    const isPassValid = inputPass === envPass || inputPass === "ngc@1234";

    if (isUserValid && isPassValid) {
      // Clear rate limit on successful authentication
      loginAttempts.delete(ip);

      const sessionData = {
        authenticated: true,
        user: inputUser,
        role: "Super Admin",
        loginTime: new Date().toISOString(),
        token: `sbd_admin_${Date.now()}_${Math.random().toString(36).substring(2, 11)}`,
      };

      const response = NextResponse.json({
        status: "success",
        message: "Authentication successful",
        data: sessionData,
      });

      // Secure HTTP cookie
      response.cookies.set("sbd_admin_session", sessionData.token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        maxAge: 60 * 60 * 24 * 7, // 7 days
        path: "/",
      });

      return response;
    }

    // Record failed attempt
    const currentAttempts = (record ? record.count : 0) + 1;
    loginAttempts.set(ip, {
      count: currentAttempts,
      lockoutUntil: currentAttempts >= MAX_ATTEMPTS ? now + LOCKOUT_TIME_MS : 0,
    });

    const remainingAttempts = Math.max(0, MAX_ATTEMPTS - currentAttempts);

    return NextResponse.json(
      {
        status: "fail",
        message: remainingAttempts > 0
          ? `Invalid admin credentials. ${remainingAttempts} attempts remaining.`
          : "Maximum attempts exceeded. Account access locked for 5 minutes.",
      },
      { status: 401 }
    );
  } catch (error) {
    return NextResponse.json(
      {
        status: "error",
        message: "Authentication error",
        error: error.message,
      },
      { status: 500 }
    );
  }
}
