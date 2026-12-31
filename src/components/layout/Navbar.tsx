"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useState, type MouseEvent } from "react";
import { NAV_LINKS } from "@/lib/site";
import { Logo } from "@/components/ui/Logo";
import { MagneticButton } from "@/components/ui/Glass";

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isHome) return;
    const els = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [isHome]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  function go(e: MouseEvent<HTMLAnchorElement>, id: string) {
    setOpen(false);
    if (!isHome) return;
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      history.replaceState(null, "", id === "home" ? "/" : `#${id}`);
    }
  }

  const href = (id: string) => (isHome ? `#${id}` : `/#${id}`);

  return (
    <header className="fixed inset-x-0 top-0 z-[80] flex justify-center px-3 pt-3 sm:px-6 sm:pt-5">
      <motion.nav
        aria-label="Primary"
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        className={`glass-nav relative z-[110] flex w-full max-w-7xl items-center justify-between rounded-full px-4 py-2.5 sm:px-6 ${
          scrolled ? "is-scrolled" : ""
        }`}
      >
        <Logo height={26} />

        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((l) => {
            const isActive = isHome && active === l.id;
            return (
              <li key={l.id}>
                <a
                  href={href(l.id)}
                  onClick={(e) => go(e, l.id)}
                  aria-current={isActive ? "true" : undefined}
                  className={`relative block rounded-full px-4 py-2 text-[13px] tracking-wide transition-colors ${
                    isActive ? "text-white" : "text-slate-400 hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full border border-white/15 bg-white/[0.07] shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_0_24px_-6px_rgba(91,157,255,0.5)]"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative">{l.label}</span>
                </a>
              </li>
            );
          })}
        </ul>

        <div className="hidden items-center gap-2 lg:flex">
          <MagneticButton href={href("enquiry")} variant="glow" size="sm">
            Become an Investor
          </MagneticButton>
        </div>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
          className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/15 bg-white/5 text-white transition-colors hover:border-white/30 hover:bg-white/10 active:scale-95 lg:hidden"
        >
          <motion.span
            animate={{ rotate: open ? 45 : 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="grid place-items-center"
          >
            <Plus className="h-5 w-5" strokeWidth={2} />
          </motion.span>
        </button>
      </motion.nav>

      <AnimatePresence>
        {open && (
          <>
            {/* Backdrop — sits below navbar & menu panel */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-[90] bg-black/70 backdrop-blur-md lg:hidden"
            />

            {/* Menu panel — fixed wrapper prevents any layout stretch on navbar */}
            <motion.div
              id="mobile-menu"
              initial={{ opacity: 0, y: -14, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.97 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-x-3 top-[4.85rem] z-[100] mx-auto max-w-lg sm:inset-x-6 lg:hidden"
            >
              <div className="glass glass-strong overflow-hidden rounded-3xl">
                <div className="no-scrollbar max-h-[calc(100dvh-6.5rem)] overflow-y-auto p-4 sm:p-5">
                  <ul className="flex flex-col gap-1">
                    {NAV_LINKS.map((l, i) => {
                      const isActive = isHome && active === l.id;
                      return (
                        <motion.li
                          key={l.id}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.04 * i + 0.05 }}
                        >
                          <a
                            href={href(l.id)}
                            onClick={(e) => go(e, l.id)}
                            aria-current={isActive ? "true" : undefined}
                            className={`flex items-center justify-between rounded-2xl px-4 py-3 text-[15px] font-medium transition-colors ${
                              isActive
                                ? "border border-white/15 bg-white/[0.08] text-white"
                                : "text-slate-300 hover:bg-white/[0.05] hover:text-white"
                            }`}
                          >
                            <span>{l.label}</span>
                            {isActive && <span className="h-1.5 w-1.5 rounded-full bg-electric" />}
                          </a>
                        </motion.li>
                      );
                    })}
                  </ul>

                  <div className="mt-4 border-t border-white/10 pt-4">
                    <a
                      href={href("enquiry")}
                      onClick={(e) => go(e, "enquiry")}
                      className="btn-glass btn-glow w-full justify-center px-5 py-3 text-sm font-medium"
                    >
                      Become an Investor
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}