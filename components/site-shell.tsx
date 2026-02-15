"use client";

import type { ReactNode } from "react";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { MobileDownloadBar } from "@/components/mobile-download-bar";

type SiteShellProps = {
  children: ReactNode;
};

export function SiteShell({ children }: SiteShellProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    // Sur mobile, certains navigateurs gardent parfois la position de scroll.
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [pathname]);

  return (
    <>
      <SiteHeader onMobileMenuChange={setMobileMenuOpen} />
      <main id="main-content" tabIndex={-1} className="pb-20 sm:pb-24 md:pb-0">
        {children}
      </main>
      <SiteFooter />
      <MobileDownloadBar hidden={mobileMenuOpen} />
    </>
  );
}
