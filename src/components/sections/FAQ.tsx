"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { useState, type ReactNode } from "react";
import { Glass } from "@/components/ui/Glass";
import { Reveal } from "@/components/ui/Reveal";
import { SITE } from "@/lib/site";

const faqs: { q: string; a: ReactNode }[] = [
  {
    q: "What is AppFR?",
    a: (
      <>
        AppFR is an ambitious technology venture focused on building next-generation social technology experiences. Our
        vision is to innovate, develop, and grow digital platforms that create meaningful opportunities for users and
        businesses.
      </>
    ),
  },
  {
    q: "What is the current fundraising target?",
    a: (
      <>
        The proposed fundraising target is ₹5,00,000 - ₹10,00,000. This is a proposed target only. Any final amount is
        subject to formal documentation, due diligence, applicable laws and mutually agreed terms.
      </>
    ),
  },
  {
    q: "What is the minimum proposed investment?",
    a: (
      <>
        The proposed starting investment is ₹50,000. Participation is intended to be flexible, subject to mutually
        agreed terms.
      </>
    ),
  },
  {
    q: "How does the proposed profit-sharing model work?",
    a: (
      <>
        AppFR is proposing a profit-sharing structure for investors. The detailed mechanics - including the share
        percentage, how profit is calculated, reporting and timing - will be set out in the formal proposal. No profit
        or return is guaranteed, and you may lose some or all of the capital you commit.
      </>
    ),
  },
  {
    q: "What is the proposed investment horizon?",
    a: (
      <>
        The proposed investment horizon is 18 months. Details such as timelines, milestones and any exit or settlement
        arrangements will be confirmed by AppFR in the formal documentation.
      </>
    ),
  },
  {
    q: "How can I receive the investment proposal?",
    a: (
      <>
        Submit the Investor Enquiry form on this page. Our team will contact you with the proposed investment
        information. Submitting the form creates an enquiry only - it does not create an investment agreement, and no
        funds are accepted through this website.
      </>
    ),
  },
  {
    q: "How can I contact the AppFR team?",
    a: (
      <>
        The quickest route is the Investor Enquiry form on this page. Our company address is{" "}
        {SITE.address}. Email: {SITE.email}. Phone: {SITE.phone}.
      </>
    ),
  },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative py-24 sm:py-32">
      <div className="relative mx-auto max-w-3xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          {/* Only "FAQ" text, no line */}
          <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.28em] text-electric">
            FAQ
          </p>
          <h2 className="font-display text-[clamp(2rem,4.5vw,3.4rem)] font-semibold leading-[1.05] tracking-[-0.02em] text-silver">
            Frequently Asked <span className="text-silver-blue">Questions.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-slate-400">
            Clear answers about the proposed terms. Where official information isn&apos;t yet available, it&apos;s clearly marked.
          </p>
        </div>

        <div className="mt-14 space-y-3.5">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={f.q} delay={0.05 * i}>
                <Glass className="rounded-3xl">
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${i}`}
                      id={`faq-btn-${i}`}
                      onClick={() => setOpen(isOpen ? null : i)}
                      className="flex w-full items-center justify-between gap-6 rounded-3xl px-6 py-5 text-left sm:px-7 sm:py-6"
                    >
                      <span className="font-display text-base font-medium text-white sm:text-lg">{f.q}</span>
                      <motion.span
                        animate={{ rotate: isOpen ? 135 : 0 }}
                        transition={{ type: "spring", stiffness: 300, damping: 22 }}
                        className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/15 bg-white/[0.05] text-slate-200"
                      >
                        <Plus className="h-4 w-4" aria-hidden />
                      </motion.span>
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`faq-panel-${i}`}
                        role="region"
                        aria-labelledby={`faq-btn-${i}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="px-6 pb-6 text-[15px] leading-relaxed text-slate-400 sm:px-7">{f.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </Glass>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}