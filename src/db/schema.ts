import { index, pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";

/**
 * Investor enquiries. A row here is ONLY an expression of interest.
 * It is not an investment agreement and no funds are accepted through the site.
 */
export const enquiries = pgTable(
  "enquiries",
  {
    id: serial("id").primaryKey(),
    fullName: text("full_name").notNull(),
    email: text("email").notNull(),
    phone: text("phone").notNull(),
    country: text("country").notNull(),
    investmentInterest: text("investment_interest").notNull(),
    preferredAmount: text("preferred_amount").notNull(),
    message: text("message").notNull().default(""),
    status: text("status").notNull().default("new"), // new | reviewed
    notifyStatus: text("notify_status").notNull().default("pending"), // pending | sent | not_configured | failed
    ipHash: text("ip_hash"),
    userAgent: text("user_agent"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index("enquiries_created_idx").on(t.createdAt), index("enquiries_email_idx").on(t.email)],
);

export type Enquiry = typeof enquiries.$inferSelect;
