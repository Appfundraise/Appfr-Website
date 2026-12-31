import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/LegalPage";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function Page() {
  return (
    <LegalPage
      title="Privacy Policy"
      intro="This policy explains what personal information AppFR collects through this website, why, and how it is handled."
      sections={[
        {
          heading: "Information we collect",
          body: [
            "When you submit an investor enquiry we collect: your full name, email address, phone number, country, investment interest, preferred investment amount and any message you choose to write.",
            "For security and abuse prevention we also store a one-way hashed form of your IP address (not the address itself) and your browser's user-agent string.",
          ],
        },
        {
          heading: "How we use it",
          body: [
            "We use your information only to review and respond to your enquiry, to send you the proposed investment information you requested, and to protect the website from spam and abuse. We do not sell your personal information.",
          ],
        },
        {
          heading: "Storage and security",
          body: [
            "Enquiries are transmitted over an encrypted connection, validated on the server, stored in a protected database and are visible only to authorised AppFR administrators. No payment or bank details are collected through this website.",
          ],
        },
        {
          heading: "Sharing",
          body: [
            "Your information may be processed by service providers that help us operate the website and send internal notifications (for example, hosting and email delivery). We may disclose information where required by law.",
          ],
        },
        {
          heading: "Retention",
          body: [
            "Enquiries are kept for as long as needed to respond and to meet legal obligations. Official retention periods will be confirmed by AppFR as required by applicable law.",
          ],
        },
        {
          heading: "Your rights",
          body: [
            "You may request access to, correction of, or deletion of your information. Contact: support@appfr.com. Postal address: 1M, 3BCE Way, Nagercoil, India.",
          ],
        },
      ]}
    />
  );
}