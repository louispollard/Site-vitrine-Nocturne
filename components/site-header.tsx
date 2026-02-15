"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Logo } from "@/components/logo";
import { DownloadLink } from "@/components/download-link";

const navItems = [
  { href: "/clients", label: "Clients" },
  { href: "/bars", label: "Bars" },
  { href: "/nocturnes", label: "Nocturnes" }
];

type SiteHeaderProps = {
  onMobileMenuChange?: (open: boolean) => void;
};

export function SiteHeader({ onMobileMenuChange }: SiteHeaderProps) {
  const pathname = usePathname();
  const [openMobileMenu, setOpenMobileMenu] = useState(false);
  const menuContainerRef = useRef<HTMLDivElement | null>(null);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    setOpenMobileMenu(false);
  }, [pathname]);

  useEffect(() => {
    onMobileMenuChange?.(openMobileMenu);
  }, [onMobileMenuChange, openMobileMenu]);

  useEffect(() => {
    const originalOverflow = document.body.style.overflow;

    if (openMobileMenu) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = originalOverflow;
    }

    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [openMobileMenu]);

  useEffect(() => {
    if (!openMobileMenu) {
      return;
    }

    const focusableElements = menuContainerRef.current?.querySelectorAll<HTMLElement>(
      "a[href], button:not([disabled])"
    );
    focusableElements?.[0]?.focus();
  }, [openMobileMenu]);

  useEffect(() => {
    if (!openMobileMenu) {
      return;
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpenMobileMenu(false);
        menuButtonRef.current?.focus();
        return;
      }

      if (event.key !== "Tab") {
        return;
      }

      const focusableElements = menuContainerRef.current?.querySelectorAll<HTMLElement>(
        "a[href], button:not([disabled])"
      );

      if (!focusableElements || focusableElements.length === 0) {
        return;
      }

      const first = focusableElements[0];
      const last = focusableElements[focusableElements.length - 1];
      const active = document.activeElement;

      if (event.shiftKey && active === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [openMobileMenu]);

  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/82 backdrop-blur-xl">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brandFrom/60 to-transparent"
        aria-hidden
      />
      <div className="container-xl relative z-50 flex h-[70px] items-center justify-between gap-3 md:h-[76px]">
        <Logo onClick={() => setOpenMobileMenu(false)} />

        <nav aria-label="Navigation principale" className="hidden items-center gap-2 md:flex">
          {navItems.map((item) => {
            const isCurrent = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                scroll
                aria-current={isCurrent ? "page" : undefined}
                className={`rounded-full px-4 py-2 text-base font-medium transition-colors ${
                  isCurrent
                    ? "bg-backgroundAlt text-foreground ring-1 ring-brandMid/40"
                    : "text-muted hover:bg-backgroundAlt/70 hover:text-foreground"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden md:block">
            <DownloadLink source="header_desktop" scroll className="cta-primary px-6 py-2.5 text-sm">
              Télécharger l&apos;app
            </DownloadLink>
          </div>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setOpenMobileMenu((prev) => !prev)}
            aria-label={openMobileMenu ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={openMobileMenu}
            aria-controls="mobile-menu"
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-backgroundAlt text-foreground md:hidden"
          >
            <span className="sr-only">Menu</span>
            <span
              aria-hidden
              className={`relative block h-4 w-4 transition-transform ${openMobileMenu ? "rotate-45" : ""}`}
            >
              <span
                className={`absolute left-0 top-[3px] h-[2px] w-4 rounded bg-foreground transition-all ${
                  openMobileMenu ? "top-[7px]" : ""
                }`}
              />
              <span
                className={`absolute left-0 top-[9px] h-[2px] w-4 rounded bg-foreground transition-all ${
                  openMobileMenu ? "top-[7px] rotate-90" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      <div
        ref={menuContainerRef}
        id="mobile-menu"
        className={`container-xl relative z-50 overflow-hidden transition-[max-height,opacity,padding] duration-300 md:hidden ${
          openMobileMenu ? "max-h-96 pb-4 opacity-100" : "max-h-0 pb-0 opacity-0"
        }`}
      >
        <nav aria-label="Navigation mobile" className="glass-card space-y-2 p-3">
          {navItems.map((item) => {
            const isCurrent = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                scroll
                onClick={() => setOpenMobileMenu(false)}
                aria-current={isCurrent ? "page" : undefined}
                className={`block rounded-xl px-4 py-2 text-base font-medium ${
                  isCurrent
                    ? "bg-backgroundAlt text-foreground ring-1 ring-border"
                    : "text-muted hover:bg-backgroundAlt hover:text-foreground"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
      {openMobileMenu ? (
        <button
          type="button"
          aria-label="Fermer le menu mobile"
          onClick={() => setOpenMobileMenu(false)}
          className="fixed inset-0 z-40 bg-black/35 md:hidden"
        />
      ) : null}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-brandMid/40 to-transparent" aria-hidden />
    </header>
  );
}
