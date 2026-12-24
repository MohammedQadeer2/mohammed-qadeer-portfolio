import { NextRequest, NextResponse } from "next/server";
import { getDatabase } from "@/lib/mongodb";
import { validateContactForm } from "@/lib/validation/contact";
import { createHash } from "crypto";

/**
 * Hash an IP address for privacy-preserving rate limiting
 */
function hashIP(ip: string): string {
  return createHash("sha256").update(ip).digest("hex").substring(0, 16);
}

/**
 * Extract client IP address from request
 * Works with Vercel's x-forwarded-for header
 */
function getClientIP(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  const ip = forwarded ? forwarded.split(",")[0].trim() : "unknown";
  return ip;
}

/**
 * Check rate limit using MongoDB-backed storage
 * Returns true if rate limit is exceeded
 */
async function checkRateLimit(ipHash: string): Promise<boolean> {
  try {
    const db = await getDatabase();
    const rateLimits = db.collection("rateLimits");

    const now = new Date();
    const oneHourAgo = new Date(now.getTime() - 60 * 60 * 1000);

    // Count submissions from this IP in the last hour
    const recentSubmissions = await rateLimits.countDocuments({
      ipHash,
      timestamp: { $gte: oneHourAgo },
    });

    // Allow 5 submissions per hour
    if (recentSubmissions >= 5) {
      return true; // Rate limit exceeded
    }

    // Record this attempt
    await rateLimits.insertOne({
      ipHash,
      timestamp: now,
    });

    // Clean up old rate limit records (older than 1 hour)
    await rateLimits.deleteMany({
      timestamp: { $lt: oneHourAgo },
    });

    return false; // Rate limit not exceeded
  } catch (error) {
    console.error("Rate limit check failed:", error);
    // On error, allow the request to proceed (fail open)
    return false;
  }
}

/**
 * Check for duplicate submissions
 * Returns true if a very similar message was submitted recently
 */
async function checkDuplicateSubmission(
  email: string,
  message: string
): Promise<boolean> {
  try {
    const db = await getDatabase();
    const contacts = db.collection("contactMessages");

    const fiveMinutesAgo = new Date(Date.now() - 5 * 60 * 1000);

    // Check for same email with very similar message in last 5 minutes
    const duplicate = await contacts.findOne({
      email,
      message,
      submittedAt: { $gte: fiveMinutesAgo },
    });

    return duplicate !== null;
  } catch (error) {
    console.error("Duplicate check failed:", error);
    // On error, allow the request (fail open)
    return false;
  }
}

/**
 * POST /api/contact
 * Handle contact form submissions
 */
export async function POST(request: NextRequest) {
  try {
    // Parse request body
    const body = await request.json();

    // Honeypot check - if 'website' field is filled, it's likely a bot
    if (body.website && body.website.trim() !== "") {
      // Silently reject spam
      return NextResponse.json(
        { success: true, message: "Message received" },
        { status: 201 }
      );
    }

    // Validate input
    const validation = validateContactForm(body);

    if (!validation.success) {
      const errors = validation.error.issues.map((issue) => ({
        field: issue.path.join("."),
        message: issue.message,
      }));

      return NextResponse.json(
        {
          success: false,
          message: "Validation failed",
          errors,
        },
        { status: 400 }
      );
    }

    const { name, email, message } = validation.data;

    // Get client IP and hash it
    const clientIP = getClientIP(request);
    const ipHash = hashIP(clientIP);

    // Check for duplicate submission first (before consuming rate limit)
    const isDuplicate = await checkDuplicateSubmission(email, message);
    if (isDuplicate) {
      return NextResponse.json(
        {
          success: false,
          message:
            "This message was already submitted recently. Please wait before submitting again.",
        },
        { status: 409 }
      );
    }

    // Check rate limit (only count non-duplicate submissions)
    const rateLimitExceeded = await checkRateLimit(ipHash);
    if (rateLimitExceeded) {
      return NextResponse.json(
        {
          success: false,
          message: "Too many requests. Please try again later.",
        },
        { status: 429 }
      );
    }

    // Store in MongoDB
    const db = await getDatabase();
    const contacts = db.collection("contactMessages");

    await contacts.insertOne({
      name,
      email,
      message,
      ipHash, // Store hashed IP, not the actual IP
      submittedAt: new Date(),
      read: false,
    });

    return NextResponse.json(
      {
        success: true,
        message: "Message sent successfully. I'll get back to you soon!",
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Contact form error:", error);

    // Don't expose internal errors to client
    return NextResponse.json(
      {
        success: false,
        message: "An error occurred while processing your request. Please try again.",
      },
      { status: 500 }
    );
  }
}

/**
 * Handle non-POST requests
 */
export async function GET() {
  return NextResponse.json(
    { message: "Method not allowed" },
    { status: 405 }
  );
}
