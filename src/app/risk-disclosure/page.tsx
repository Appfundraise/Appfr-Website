import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/LegalPage";

export const metadata: Metadata = { title: "Investment Risk Disclosure" };

export default function Page() {
  return (
    <LegalPage
      title="Investment Risk Disclosure"
      intro="Investing in an early-stage technology venture is risky. Please read this disclosure carefully before submitting an enquiry or considering any participation."
      sections={[
        {
          heading: "Risk of loss",
          body: [
            "Investment involves risk. You may lose some or all of the money you commit. Only consider participation using funds you can afford to lose.",
          ],
        },
        {
          heading: "No guaranteed returns",
          body: [
            "All figures on this website - including the funding target, starting investment, investment horizon and any reference to a profit-sharing structure - are proposed fundraising terms only. They are not guarantees, forecasts or projections of returns or profits. Any profit-sharing depends on the venture actually generating distributable profit, which may never occur.",
          ],
        },
        {
          heading: "Early-stage venture risk",
          body: [
            "AppFR is at an early development stage. Early-stage ventures commonly face product, market, technology, funding, execution and competition risks, and many do not succeed.",
          ],
        },
        {
          heading: "Illiquidity and horizon",
          body: [
            "The proposed investment horizon is 18 months. Funds committed may not be accessible before the end of any agreed period, and there may be no market in which an interest can be sold. Exit and settlement arrangements are to be confirmed in formal documentation.",
          ],
        },
        {
          heading: "Documentation, due diligence and law",
          body: [
            "Any investment is subject to formal written documentation, due diligence by both parties, applicable laws and regulations, and mutually agreed terms. Nothing on this website creates a binding agreement.",
            "Company registration and regulatory details will be provided in the formal documentation. Do not assume any particular registration, licence or approval exists unless it has been provided to you in writing.",
          ],
        },
        {
          heading: "No investor protection assumed",
          body: [
            "Do not assume that any deposit insurance, investor-compensation scheme, guarantee or other protection applies to your participation unless it is confirmed to you in writing in the formal documentation.",
          ],
        },
        {
          heading: "No funds accepted through this website",
          body: [
            "AppFR does not accept investment funds through this website. Submitting an enquiry does not create an investment and does not oblige you or AppFR to proceed. Funds should not be transferred until the necessary legal and compliance requirements have been verified and formal documentation has been agreed.",
          ],
        },
        {
          heading: "Seek independent advice",
          body: [
            "This website does not provide investment, legal, tax or accounting advice. Please obtain independent professional advice before making any investment decision.",
          ],
        },
      ]}
    />
  );
}