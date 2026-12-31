import { z } from "zod";
import { AMOUNT_OPTIONS, INTEREST_OPTIONS } from "./site";

const clean = (s: string) => s.replace(/[\u0000-\u001F\u007F]/g, " ").trim();

export const enquirySchema = z.object({
  fullName: z
    .string()
    .transform(clean)
    .pipe(
      z
        .string()
        .min(2, "Please enter your full name.")
        .max(100, "Name is too long.")
        .regex(/^[\p{L}\p{M}][\p{L}\p{M}\s.'’-]*$/u, "Name contains unsupported characters."),
    ),
  email: z
    .string()
    .transform((s) => clean(s).toLowerCase())
    .pipe(z.string().max(160, "Email is too long.").email("Please enter a valid email address.")),
  phone: z
    .string()
    .transform(clean)
    .pipe(
      z
        .string()
        .regex(/^\+?[0-9][0-9\s()-]{6,18}[0-9]$/, "Please enter a valid phone number (7–15 digits, optional +country code)."),
    ),
  country: z.string().transform(clean).pipe(z.string().min(2, "Please enter your country.").max(80, "Country is too long.")),
  investmentInterest: z.enum(INTEREST_OPTIONS, { message: "Please select your investment interest." }),
  preferredAmount: z.enum(AMOUNT_OPTIONS, { message: "Please select a preferred investment amount." }),
  message: z
    .string()
    .max(2000, "Message must be 2000 characters or fewer.")
    .transform(clean)
    .optional()
    .default(""),
  consent: z.literal(true, { message: "Please confirm that you understand this is an enquiry only." }),
  website: z.string().max(0).optional().default(""), // honeypot
});

export type EnquiryInput = z.input<typeof enquirySchema>;
export type EnquiryData = z.output<typeof enquirySchema>;
