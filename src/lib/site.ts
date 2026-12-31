export const SITE = {
  name: "AppFR",
  tagline: "Invest • Support • Grow",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  address: "1M, 3BCE Way, Nagercoil, India.",
  // Official contact details
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "support@appfr.com",
  phone: process.env.NEXT_PUBLIC_CONTACT_PHONE || "+91 8637499303",
  // Social links are shown only when official accounts are supplied.
  social: {
    linkedin: process.env.NEXT_PUBLIC_SOCIAL_LINKEDIN ?? "",
    instagram: process.env.NEXT_PUBLIC_SOCIAL_INSTAGRAM ?? "",
    x: process.env.NEXT_PUBLIC_SOCIAL_X ?? "",
  },
} as const;

export const NAV_LINKS = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Investment Opportunity", id: "opportunity" },
  { label: "Why AppFR", id: "why" },
  { label: "FAQ", id: "faq" },
] as const;

export const AMOUNT_OPTIONS = ["₹50,000", "₹1,00,000", "₹2,00,000", "₹5,00,000", "Other"] as const;

export const INTEREST_OPTIONS = [
  "Proposed profit-sharing participation",
  "Receive the investment proposal",
  "Discuss flexible participation terms",
  "General information about AppFR",
] as const;