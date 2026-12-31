import { Lock } from "lucide-react";
import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/SiteShell";
import { Glass, MagneticButton } from "@/components/ui/Glass";

export const metadata: Metadata = {
  title: "Investor Login",
  robots: { index: false, follow: true },
};

export default function InvestorLoginPage() {
  return (
    <SiteShell>
      <section className="relative flex min-h-[80svh] items-center justify-center px-5 pb-24 pt-36">
        <div aria-hidden className="orb left-1/2 top-1/3 h-[420px] w-[620px] -translate-x-1/2 bg-electric/10" />
        <Glass strong className="relative w-full max-w-lg rounded-[2rem] p-8 text-center sm:p-12">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl border border-white/15 bg-white/[0.05] text-electric">
            <Lock className="h-6 w-6" strokeWidth={1.5} aria-hidden />
          </span>
          <h1 className="font-display text-silver mt-6 text-3xl font-semibold tracking-tight">Investor Login</h1>
          <p className="mt-4 text-sm leading-relaxed text-slate-400">
            The investor portal is not open yet. Access will be provided by the AppFR team to verified investors after
            the necessary legal and compliance requirements have been completed. No account can be created on this
            website at this time.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <MagneticButton href="/#enquiry" variant="glow">
              Submit an Investor Enquiry
            </MagneticButton>
            <MagneticButton href="/">Back to Home</MagneticButton>
          </div>
        </Glass>
      </section>
    </SiteShell>
  );
}
