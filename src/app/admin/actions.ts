"use server";

import { eq } from "drizzle-orm";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { db } from "@/db";
import { enquiries } from "@/db/schema";
import { adminConfigured, clearAdminSession, isAdmin, passwordMatches, setAdminSession } from "@/lib/admin-auth";
import { clientIp, rateLimit } from "@/lib/rate-limit";

export async function login(formData: FormData) {
  const ip = clientIp(await headers());
  if (!rateLimit(`admin-login:${ip}`, 8, 15 * 60 * 1000).ok) redirect("/admin?error=rate");
  const pw = String(formData.get("password") ?? "");
  if (!adminConfigured() || !passwordMatches(pw)) redirect("/admin?error=invalid");
  await setAdminSession();
  redirect("/admin");
}

export async function logout() {
  await clearAdminSession();
  redirect("/admin");
}

export async function setStatus(formData: FormData) {
  if (!(await isAdmin())) redirect("/admin");
  const id = Number(formData.get("id"));
  const status = formData.get("status") === "reviewed" ? "reviewed" : "new";
  if (!Number.isInteger(id)) return;
  await db.update(enquiries).set({ status }).where(eq(enquiries.id, id));
  revalidatePath("/admin");
}
