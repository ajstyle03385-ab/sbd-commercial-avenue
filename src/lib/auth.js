import crypto from "crypto";

/**
 * Hash a plain text password using cryptographic scrypt algorithm with unique salt
 */
export function hashPassword(password) {
  if (!password || typeof password !== "string") {
    throw new Error("Valid password string is required");
  }
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto.scryptSync(password.trim(), salt, 64).toString("hex");
  return { hash, salt };
}

/**
 * Verify a plain text password against stored hash and salt using timingSafeEqual
 */
export function verifyPassword(password, storedHash, salt) {
  if (!password || !storedHash || !salt) return false;
  try {
    const calculatedHash = crypto.scryptSync(password.trim(), salt, 64).toString("hex");
    const storedBuffer = Buffer.from(storedHash, "hex");
    const calculatedBuffer = Buffer.from(calculatedHash, "hex");

    if (storedBuffer.length !== calculatedBuffer.length) {
      return false;
    }
    return crypto.timingSafeEqual(storedBuffer, calculatedBuffer);
  } catch (err) {
    console.error("Password verification error:", err);
    return false;
  }
}

/**
 * Generate a random cryptographically secure session token
 */
export function generateSessionToken(role = "admin", username = "user") {
  const randomPart = crypto.randomBytes(24).toString("hex");
  const timestamp = Date.now();
  return `sbd_${role}_${username}_${timestamp}_${randomPart}`;
}

/**
 * Slugify text into clean URL slug
 */
export function slugify(text) {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-") // Replace spaces with -
    .replace(/[^\w-]+/g, "") // Remove all non-word chars
    .replace(/--+/g, "-") // Replace multiple - with single -
    .replace(/^-+/, "") // Trim - from start of text
    .replace(/-+$/, ""); // Trim - from end of text
}
