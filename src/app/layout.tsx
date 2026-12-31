import type { Metadata, Viewport } from "next";
import { Inter, Sora } from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";
import { SITE } from "@/lib/site";
import { Chatbot } from "@/components/Chatbot";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const sora = Sora({ subsets: ["latin"], variable: "--font-sora", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "AppFR - Approach for Investors",
    template: "%s | AppFR",
  },
  description:
    "AppFR is an ambitious next-generation social technology venture. Explore the proposed fundraising terms and submit an investor enquiry. Investment involves risk.",
  applicationName: "AppFR",
  keywords: ["AppFR", "technology venture", "investor enquiry", "social technology", "Nagercoil"],
  openGraph: {
    title: "AppFR - Invest in the Future of Technology",
    description:
      "Be part of an ambitious next-generation social technology venture. Proposed terms only; subject to documentation, due diligence and applicable laws.",
    type: "website",
    siteName: "AppFR",
  },
  robots: { index: true, follow: true },
  icons: { icon: "/icon.svg" },
};

export const viewport: Viewport = {
  themeColor: "#04060c",
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${inter.variable} ${sora.variable}`}>
      <body
        className="grain min-h-screen text-blue-300 antialiased"
        style={{
          backgroundColor: "#04060c",
          backgroundImage: 'url("/appfr-bg.jpg")',
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          backgroundAttachment: "fixed",
        }}
      >
        {children}
        <Chatbot />
      </body>
    </html>
  );
}