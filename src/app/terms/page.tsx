import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/LegalPage";

export const metadata: Metadata = { title: "Terms & Conditions" };

export default function Page() {
  return (
    <LegalPage
      title="Terms & Conditions"
      intro="By using this website you agree to these terms. Please read them together with the Investment Risk Disclosure."
      sections={[
        {
          heading: "Information only",
          body: [
            "This website provides general information about AppFR and its proposed fundraising terms. It is not an offer or solicitation to sell securities, and it is not investment, legal, tax or financial advice.",
          ],
        },
        {
          heading: "Proposed terms",
          body: [
            "All amounts, structures and timeframes shown are proposals for discussion. They may change and are subject to formal documentation, due diligence, applicable laws and mutually agreed terms. No profit or return is guaranteed.",
          ],
        },
        {
          heading: "Enquiries are not agreements",
          body: [
            "Submitting the investor enquiry form only registers your interest. It does not create an investment agreement, does not commit either party, and does not result in any funds being accepted. AppFR does not accept investment funds through this website.",
          ],
        },
        {
          heading: "Your responsibilities",
          body: [
            "You agree to provide accurate information, not to misuse the website or attempt to disrupt it, and not to submit automated or fraudulent enquiries.",
          ],
        },
        {
          heading: "Intellectual property",
          body: [
            "The AppFR name, logo and website content belong to AppFR and may not be copied or used without permission.",
          ],
        },
        {
          heading: "Limitation of liability",
          body: [
            "To the extent permitted by law, AppFR is not liable for losses arising from reliance on the information on this website. Information may be updated without notice.",
          ],
        },
        {
          heading: "Governing law",
          body: [
            "These terms are governed by the laws of India, and the courts at Nagercoil, Tamil Nadu shall have exclusive jurisdiction over any disputes arising from the use of this website.",
          ],
        },
      ]}
    />
  );
}