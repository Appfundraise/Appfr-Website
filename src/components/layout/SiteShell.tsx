import type { ReactNode } from "react";
import { Loader } from "@/components/ui/Loader";
import { MouseGlow } from "@/components/ui/MouseGlow";
import { Footer } from "./Footer";
import { Navbar } from "./Navbar";

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <>
      <Loader />
      <MouseGlow />
      <a
        href="#main"
        className="sr-only z-[200] rounded-full bg-white px-4 py-2 text-sm text-black focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main" className="overflow-x-clip">
        {children}
      </main>
      <Footer />
    </>
  );
}
