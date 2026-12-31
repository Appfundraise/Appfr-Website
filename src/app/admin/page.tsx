import { desc, eq, sql } from "drizzle-orm";
import type { Metadata } from "next";
import { db } from "@/db";
import { enquiries } from "@/db/schema";
import { adminConfigured, isAdmin } from "@/lib/admin-auth";
import { Logo } from "@/components/ui/Logo";
import { login, logout, setStatus } from "./actions";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Admin", robots: { index: false, follow: false } };

const notifyLabel: Record<string, string> = {
  sent: "Email sent",
  pending: "Pending",
  not_configured: "Email not configured",
  failed: "Email failed",
};

export default async function AdminPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  const shell = "mx-auto max-w-6xl px-5 py-10 sm:px-8";

  if (!adminConfigured()) {
    return (
      <main className={shell}>
        <Logo height={28} />
        <div className="glass mt-10 max-w-lg rounded-3xl p-8">
          <h1 className="font-display text-xl font-semibold text-white">Admin is disabled</h1>
          <p className="mt-3 text-sm text-slate-400">
            Set the <code className="text-electric">ADMIN_PASSWORD</code> environment variable (minimum 8 characters) to
            enable the enquiries dashboard.
          </p>
        </div>
      </main>
    );
  }

  if (!(await isAdmin())) {
    return (
      <main className={shell}>
        <Logo height={28} />
        <form action={login} className="glass mt-10 max-w-sm rounded-3xl p-8">
          <h1 className="font-display text-xl font-semibold text-white">Admin sign in</h1>
          <label htmlFor="password" className="mb-2 mt-6 block text-xs uppercase tracking-widest text-slate-400">
            Password
          </label>
          <input id="password" name="password" type="password" required autoComplete="current-password" className="field" />
          {error && (
            <p role="alert" className="mt-3 text-sm text-red-300">
              {error === "rate" ? "Too many attempts. Try again later." : "Incorrect password."}
            </p>
          )}
          <button type="submit" className="btn-glass btn-glow mt-6 w-full">
            Sign in
          </button>
        </form>
      </main>
    );
  }

  const rows = await db.select().from(enquiries).orderBy(desc(enquiries.createdAt)).limit(200);
  const [{ n }] = await db.select({ n: sql<number>`count(*)::int` }).from(enquiries).where(eq(enquiries.status, "new"));

  return (
    <main className={shell}>
      <div className="flex items-center justify-between">
        <Logo height={28} />
        <form action={logout}>
          <button className="btn-glass btn-sm" type="submit">
            Sign out
          </button>
        </form>
      </div>
      <h1 className="font-display text-silver mt-10 text-3xl font-semibold">Investor enquiries</h1>
      <p className="mt-2 text-sm text-slate-400">
        <span className="font-medium text-white">{n}</span> new · {rows.length} shown. Enquiries are expressions of
        interest only — not agreements.
      </p>

      <div className="mt-8 space-y-4">
        {rows.length === 0 && <p className="glass rounded-2xl p-6 text-sm text-slate-400">No enquiries yet.</p>}
        {rows.map((r) => (
          <article key={r.id} className="glass rounded-3xl p-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="font-display text-lg font-semibold text-white">
                  {r.fullName}{" "}
                  <span className="ml-2 text-xs font-normal text-slate-500">
                    AFR-{String(r.id).padStart(5, "0")}
                  </span>
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  {r.createdAt.toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })} IST · {notifyLabel[r.notifyStatus] ?? r.notifyStatus}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span
                  className={`rounded-full border px-3 py-1 text-xs ${
                    r.status === "new"
                      ? "border-electric/50 bg-electric/10 text-electric"
                      : "border-white/15 text-slate-400"
                  }`}
                >
                  {r.status === "new" ? "New" : "Reviewed"}
                </span>
                <form action={setStatus}>
                  <input type="hidden" name="id" value={r.id} />
                  <input type="hidden" name="status" value={r.status === "new" ? "reviewed" : "new"} />
                  <button type="submit" className="btn-glass btn-sm">
                    {r.status === "new" ? "Mark reviewed" : "Mark new"}
                  </button>
                </form>
              </div>
            </div>
            <dl className="mt-5 grid gap-x-8 gap-y-3 text-sm sm:grid-cols-2 lg:grid-cols-3">
              {[
                ["Email", r.email],
                ["Phone", r.phone],
                ["Country", r.country],
                ["Interest", r.investmentInterest],
                ["Preferred amount", r.preferredAmount],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="text-xs uppercase tracking-widest text-slate-500">{k}</dt>
                  <dd className="mt-0.5 break-words text-slate-200">{v}</dd>
                </div>
              ))}
            </dl>
            {r.message && <p className="mt-4 whitespace-pre-wrap break-words rounded-2xl bg-white/[0.03] p-4 text-sm text-slate-300">{r.message}</p>}
          </article>
        ))}
      </div>
    </main>
  );
}
