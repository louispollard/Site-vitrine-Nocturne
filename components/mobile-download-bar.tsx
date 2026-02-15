"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { DownloadLink } from "@/components/download-link";

type MobileDownloadBarProps = {
  hidden?: boolean;
};

function isEditableElement(element: Element | null) {
  if (!(element instanceof HTMLElement)) {
    return false;
  }

  const tagName = element.tagName;
  return (
    tagName === "INPUT" ||
    tagName === "TEXTAREA" ||
    tagName === "SELECT" ||
    element.isContentEditable
  );
}

export function MobileDownloadBar({ hidden = false }: MobileDownloadBarProps) {
  const prefersReducedMotion = useReducedMotion();
  const pathname = usePathname();
  const [showAfterScroll, setShowAfterScroll] = useState(false);
  const [hasInputFocus, setHasInputFocus] = useState(false);
  const [footerVisible, setFooterVisible] = useState(false);
  const [inlineDownloadVisible, setInlineDownloadVisible] = useState(false);
  const [isScrollingDown, setIsScrollingDown] = useState(false);
  const lastScrollYRef = useRef(0);
  const visibleInlineCtasRef = useRef(new Set<Element>());

  useEffect(() => {
    function onScroll() {
      const currentY = window.scrollY;
      setShowAfterScroll(currentY > 180);

      const delta = currentY - lastScrollYRef.current;
      if (Math.abs(delta) > 4) {
        if (currentY < 140) {
          setIsScrollingDown(false);
        } else {
          setIsScrollingDown(delta > 0);
        }
      }

      lastScrollYRef.current = currentY;
    }

    lastScrollYRef.current = window.scrollY;
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    const currentY = window.scrollY;
    setShowAfterScroll(currentY > 180);
    setIsScrollingDown(false);
    lastScrollYRef.current = currentY;
  }, [pathname]);

  useEffect(() => {
    function onFocusIn(event: FocusEvent) {
      setHasInputFocus(isEditableElement(event.target as Element | null));
    }

    function onFocusOut() {
      requestAnimationFrame(() => {
        setHasInputFocus(isEditableElement(document.activeElement));
      });
    }

    document.addEventListener("focusin", onFocusIn);
    document.addEventListener("focusout", onFocusOut);

    return () => {
      document.removeEventListener("focusin", onFocusIn);
      document.removeEventListener("focusout", onFocusOut);
    };
  }, []);

  useEffect(() => {
    const footer = document.querySelector("footer");

    if (!footer || typeof IntersectionObserver === "undefined") {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setFooterVisible(entry.isIntersecting);
      },
      { threshold: 0.05 }
    );

    observer.observe(footer);
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") {
      setInlineDownloadVisible(false);
      return;
    }

    const downloadButtons = Array.from(
      document.querySelectorAll<HTMLAnchorElement>("a[data-download-cta='inline']")
    );

    if (downloadButtons.length === 0) {
      setInlineDownloadVisible(false);
      return;
    }

    const visibleSet = visibleInlineCtasRef.current;
    visibleSet.clear();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.intersectionRatio > 0.35) {
            visibleSet.add(entry.target);
          } else {
            visibleSet.delete(entry.target);
          }
        }

        setInlineDownloadVisible(visibleSet.size > 0);
      },
      {
        threshold: [0, 0.35, 0.75],
        rootMargin: "0px 0px -8% 0px"
      }
    );

    for (const button of downloadButtons) {
      observer.observe(button);
    }

    return () => {
      observer.disconnect();
      visibleSet.clear();
    };
  }, [pathname]);

  const shouldShow =
    !hidden &&
    showAfterScroll &&
    !hasInputFocus &&
    !footerVisible &&
    !inlineDownloadVisible &&
    !isScrollingDown;

  return (
    <AnimatePresence>
      {shouldShow ? (
        <motion.div
          key="mobile-download-bar"
          initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 22 }}
          transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.24, ease: "easeOut" }}
          className="pointer-events-none fixed inset-x-0 bottom-0 z-[55] px-2.5 md:hidden"
          style={{
            // On limite volontairement l'inset iOS pour éviter une barre trop haute visuellement.
            paddingBottom: "clamp(0.14rem, env(safe-area-inset-bottom, 0px), 0.6rem)"
          }}
          aria-hidden={!shouldShow}
        >
          <div className="container-xl px-0">
            <div className="pointer-events-auto brand-outline rounded-xl bg-background/88 p-1.25 backdrop-blur-xl">
              <DownloadLink
                source="mobile_sticky"
                placement="sticky"
                className="cta-primary w-full justify-center py-2.5 text-[0.95rem]"
                aria-label="Télécharger l'application Nocturne"
              >
                Télécharger l&apos;app
              </DownloadLink>
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
