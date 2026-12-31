import { MapPin, Mail, Phone } from "lucide-react";
import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { NAV_LINKS, SITE } from "@/lib/site";

const colTitle = "text-[11px] font-medium uppercase tracking-[0.28em] text-slate-500";
const linkCls = "text-sm text-slate-400 transition-colors hover:text-white";

export function Footer() {
  const socials = [
    { href: SITE.social.linkedin, label: "LinkedIn", short: "in" },
    { href: SITE.social.instagram, label: "Instagram", short: "ig" },
    { href: SITE.social.x, label: "X (Twitter)", short: "X" },
  ].filter((s) => s.href);

  return (
    <footer id="contact" className="relative border-t border-white/10 bg-gradient-to-b from-transparent to-black/60">
      {/* Risk disclaimer */}
      <div className="mx-auto max-w-7xl px-5 pt-14 sm:px-8">
        <div className="glass rounded-3xl p-6 sm:p-7">
          <p className="text-xs leading-relaxed text-slate-400 sm:text-[13px]">
            <strong className="font-medium text-slate-200">Investment risk disclaimer.</strong> Investment involves risk,
            including the possible loss of some or all capital. All figures and terms shown on this website are proposed
            fundraising terms only and are not guaranteed returns, profits or projections. All investments are subject
            to formal documentation, due diligence, applicable laws and mutually agreed terms. AppFR does not accept
            investment funds through this website. Nothing here is an offer to sell securities or investment advice.
            Please read the{" "}
            <Link href="/risk-disclosure" className="text-electric underline-offset-4 hover:underline">
              Investment Risk Disclosure
            </Link>
            .
          </p>
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
        <div>
          <Logo height={34} />
          <p className="mt-5 text-sm tracking-[0.3em] text-slate-300">Invest • Support • Grow</p>

          <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-500">
            We&apos;re building a next-generation social technology venture and inviting investors who want to be
            part of something ambitious from the ground up. We have the vision and groundwork in place, now we&apos;re
            looking for the right partners to help us scale.!
          </p>

          <ul className="mt-4 max-w-xs space-y-1.5 text-sm text-slate-500">
            <li>
              <span className="font-medium text-slate-300">Invest</span> - Back a bold idea with real potential.
            </li>
            <li>
              <span className="font-medium text-slate-300">Support</span> - Bring your network and strategic guidance.
            </li>
            <li>
              <span className="font-medium text-slate-300">Grow</span> - Share in the journey from traction to impact.
            </li>
          </ul>

          <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-500">
            We&apos;re not just looking for funding - we&apos;re looking for partners.{" "}
            <Link href="/#enquiry" className="text-electric underline-offset-4 hover:underline">
              If that&apos;s you, let&apos;s talk.
            </Link>
          </p>

          {socials.length > 0 && (
            <ul className="mt-6 flex gap-3">
              {socials.map(({ href, label, short }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-white/5 text-xs font-semibold text-slate-300 transition hover:border-white/40 hover:text-white"
                  >
                    {short}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <nav aria-label="Quick navigation">
          <h2 className={colTitle}>Quick Navigation</h2>
          <ul className="mt-5 space-y-3">
            {NAV_LINKS.map((l) => (
              <li key={l.id}>
                <Link href={l.id === "home" ? "/" : `/#${l.id}`} className={linkCls}>
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/investor-login" className={linkCls}>
                Investor Login
              </Link>
            </li>
          </ul>
        </nav>

        <div>
          <h2 className={colTitle}>Investment Enquiries</h2>
          <ul className="mt-5 space-y-3">
            <li>
              <Link href="/#enquiry" className={linkCls}>
                Become an Investor
              </Link>
            </li>
            <li>
              <Link href="/#opportunity" className={linkCls}>
                Proposed Terms
              </Link>
            </li>
            <li>
              <Link href="/#faq" className={linkCls}>
                Investor FAQ
              </Link>
            </li>
          </ul>
          <h2 className={`${colTitle} mt-8`}>Legal</h2>
          <ul className="mt-5 space-y-3">
            <li><Link href="/privacy" className={linkCls}>Privacy Policy</Link></li>
            <li><Link href="/terms" className={linkCls}>Terms &amp; Conditions</Link></li>
            <li><Link href="/risk-disclosure" className={linkCls}>Investment Risk Disclosure</Link></li>
          </ul>
        </div>

        <div>
          <h2 className={colTitle}>Contact Information</h2>
          <ul className="mt-5 space-y-4 text-sm text-slate-400">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-electric" strokeWidth={1.6} aria-hidden />
              <address className="not-italic">{SITE.address}</address>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-electric" strokeWidth={1.6} aria-hidden />
              <a href={`mailto:${SITE.email}`} className="hover:text-white">
                {SITE.email}
              </a>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-electric" strokeWidth={1.6} aria-hidden />
              <a href={`tel:${SITE.phone.replace(/\s/g, "")}`} className="hover:text-white">
                {SITE.phone}
              </a>
            </li>
          </ul>
          <p className="mt-5 text-xs text-slate-500">
            For now, the fastest way to reach us is the{" "}
            <Link href="/#enquiry" className="text-electric underline-offset-4 hover:underline">investor enquiry form</Link>.
          </p>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-center gap-2 px-5 pb-24 pt-7 text-center sm:px-8 sm:pb-10">
          <p className="text-xs font-medium tracking-wide text-slate-300">
            © {new Date().getFullYear()} AppFR. All rights reserved.
          </p>
          <p className="text-[11px] leading-relaxed text-slate-500">
            Proposed terms only · Not an offer of securities · Investment involves risk
          </p>
        </div>
      </div>
    </footer>
  );
}