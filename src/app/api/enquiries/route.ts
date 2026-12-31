import { createHash } from "node:crypto";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { enquiries } from "@/db/schema";
import { notifyAdmin } from "@/lib/notify";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { enquirySchema } from "@/lib/validation";

export const dynamic = "force-dynamic";

const json = (body: unknown, status = 200, headers?: Record<string, string>) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store", ...headers } });

export async function POST(req: Request) {
  // Basic abuse protection
  const ip = clientIp(req.headers);
  const limit = rateLimit(`enquiry:${ip}`, 5, 15 * 60 * 1000);
  if (!limit.ok) {
    return json(
      { ok: false, error: "Too many submissions. Please try again later." },
      429,
      { "Retry-After": String(limit.retryAfter) },
    );
  }

  const len = Number(req.headers.get("content-length") ?? 0);
  if (len > 20_000) return json({ ok: false, error: "Request too large." }, 413);

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return json({ ok: false, error: "Invalid request." }, 400);
  }

  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const k = String(issue.path[0] ?? "form");
      fieldErrors[k] ??= issue.message;
    }
    // Honeypot tripped: pretend nothing, but store nothing.
    if (fieldErrors.website) return json({ ok: false, error: "Submission rejected." }, 400);
    return json({ ok: false, error: "Please correct the highlighted fields.", fieldErrors }, 422);
  }

  const d = parsed.data;
  const salt = process.env.IP_HASH_SALT ?? "appfr-enquiry";
  const ipHash = createHash("sha256").update(`${salt}:${ip}`).digest("hex");

  let row;
  try {
    [row] = await db
      .insert(enquiries)
      .values({
        fullName: d.fullName,
        email: d.email,
        phone: d.phone,
        country: d.country,
        investmentInterest: d.investmentInterest,
        preferredAmount: d.preferredAmount,
        message: d.message,
        ipHash,
        userAgent: (req.headers.get("user-agent") ?? "").slice(0, 300),
      })
      .returning();
  } catch (err) {
    console.error("[enquiry] database error", err instanceof Error ? err.message : err);
    return json({ ok: false, error: "We could not save your enquiry. Please try again shortly." }, 500);
  }

  // Admin notification — never blocks or fails the enquiry itself.
  const notifyStatus = await notifyAdmin(row);
  try {
    await db.update(enquiries).set({ notifyStatus }).where(eq(enquiries.id, row.id));
  } catch {}

  return json({ ok: true, reference: `AFR-${String(row.id).padStart(5, "0")}` }, 201);
}
