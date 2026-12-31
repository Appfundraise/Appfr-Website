import { SiteShell } from "@/components/layout/SiteShell";
import { About } from "@/components/sections/About";
import { EnquiryForm } from "@/components/sections/EnquiryForm";
import { FAQ } from "@/components/sections/FAQ";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { Hero } from "@/components/sections/Hero";
import { Opportunity } from "@/components/sections/Opportunity";
import { Vision } from "@/components/sections/Vision";
import { WhyAppFR } from "@/components/sections/WhyAppFR";
import { SITE } from "@/lib/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE.name,
  slogan: SITE.tagline,
  url: SITE.url,
  email: SITE.email,
  telephone: SITE.phone,
  address: {
    "@type": "PostalAddress",
    streetAddress: "1M, 3BCE Way",
    addressLocality: "Nagercoil",
    addressCountry: "IN",
  },
};

export default function HomePage() {
  return (
    <SiteShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Hero />
      <About />
      <Opportunity />
      <WhyAppFR />
      <Vision />
      <EnquiryForm />
      <FAQ />
      <FinalCTA />
    </SiteShell>
  );
}