"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

type LogoProps = {
  onClick?: () => void;
};

export function Logo({ onClick }: LogoProps) {
  const pathname = usePathname();

  function handleClick() {
    onClick?.();

    // Si on est déjà sur l'accueil, un clic sur le logo remonte immédiatement en haut.
    if (pathname === "/") {
      window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
    }
  }

  return (
    <Link
      href="/"
      scroll
      onClick={handleClick}
      className="group inline-flex items-center gap-2.5 rounded-full border border-transparent px-1.5 py-1 transition-colors hover:border-border/80 sm:gap-3"
      aria-label="Nocturne - retour à l'accueil"
    >
      <span className="relative inline-flex h-11 w-11 items-center justify-center overflow-hidden rounded-full bg-backgroundAlt ring-1 ring-white/12 transition-transform group-hover:-translate-y-0.5">
        <Image
          src="/brand/nocturne-mark.png"
          alt=""
          width={44}
          height={44}
          className="h-8 w-8 object-contain"
          priority
        />
      </span>
      <span className="wordmark-text text-[1.25rem] leading-none sm:text-[1.45rem]">
        Nocturne
      </span>
    </Link>
  );
}
