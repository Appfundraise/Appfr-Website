import type { Enquiry } from "@/db/schema";

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export type NotifyResult = "sent" | "not_configured" | "failed";

/**
 * Notifies the AppFR admin team of a new enquiry by email via Resend.
 * Requires RESEND_API_KEY and ADMIN_NOTIFY_EMAIL. If unconfigured, the enquiry is still stored
 * and is visible (flagged as new) in the protected /admin dashboard.
 */
export async function notifyAdmin(e: Enquiry): Promise<NotifyResult> {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.ADMIN_NOTIFY_EMAIL;
  if (!key || !to) return "not_configured";

  const from = process.env.NOTIFY_FROM_EMAIL || "AppFR Enquiries <onboarding@resend.dev>";
  const rows: [string, string][] = [
    ["Reference", `#${e.id}`],
    ["Name", e.fullName],
    ["Email", e.email],
    ["Phone", e.phone],
    ["Country", e.country],
    ["Interest", e.investmentInterest],
    ["Preferred amount", e.preferredAmount],
    ["Message", e.message || "—"],
  ];
  const html = `<div style="font-family:system-ui,sans-serif"><h2>New AppFR investor enquiry</h2>
  <p>This is an enquiry only — no agreement has been made and no funds have been accepted.</p>
  <table cellpadding="6" style="border-collapse:collapse">${rows
    .map(([k, v]) => `<tr><td style="color:#667"><b>${k}</b></td><td>${esc(v)}</td></tr>`)
    .join("")}</table></div>`;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, to: to.split(",").map((s) => s.trim()), reply_to: e.email, subject: `New investor enquiry #${e.id} — ${e.fullName}`, html }),
      signal: AbortSignal.timeout(8000),
    });
    return res.ok ? "sent" : "failed";
  } catch {
    return "failed";
  }
}
