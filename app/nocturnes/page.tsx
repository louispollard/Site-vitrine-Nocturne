import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { DownloadLink } from "@/components/download-link";
import { Reveal } from "@/components/reveal";
import { INSTAGRAM_URL, SITE_URL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Nocturnes",
  description:
    "Les Nocturnes: des soirées spéciales organisées ponctuellement par Nocturne.",
  alternates: {
    canonical: "/nocturnes"
  },
  openGraph: {
    title: "Nocturne | Les Nocturnes",
    description:
      "Des soirées spéciales organisées ponctuellement.",
    url: `${SITE_URL.replace(/\/$/, "")}/nocturnes`,
    images: ["/og.jpg"]
  },
  twitter: {
    card: "summary_large_image",
    title: "Nocturne | Les Nocturnes",
    description:
      "Des soirées spéciales organisées ponctuellement.",
    images: ["/og.jpg"]
  }
};

export default function NocturnesPage() {
  const hasInstagramUrl = INSTAGRAM_URL.startsWith("http");

  return (
    <div className="page-shell">
      <section className="brand-outline relative overflow-hidden rounded-[2rem] bg-hero-grid p-8 sm:p-10">
        <div className="pointer-events-none absolute -left-20 top-0 h-44 w-44 rounded-full bg-brandMid/20 blur-3xl" />
        <div className="pointer-events-none absolute -right-10 bottom-0 h-44 w-44 rounded-full bg-brandTo/20 blur-3xl" />
        <Reveal className="relative space-y-6">
          <p className="section-kicker">Nocturnes</p>
          <h1 className="font-display text-4xl font-black leading-tight sm:text-6xl lg:text-[4rem]">
            Les Nocturnes.
          </h1>
          <p className="section-body max-w-3xl">Des soirées spéciales organisées ponctuellement.</p>
        </Reveal>
      </section>

      <section className="glass-card grid gap-6 p-7 sm:p-10 lg:grid-cols-[1fr_0.7fr] lg:items-center">
        <Reveal>
          <h2 className="text-3xl font-black sm:text-4xl">Aucune date annoncée pour le moment.</h2>
          <p className="mt-3 text-base text-muted">Les prochaines Nocturnes seront publiées ici.</p>
        </Reveal>
        <Reveal delay={0.08} className="mx-auto w-full max-w-[220px]">
          <div className="rounded-[1.8rem] border border-white/15 bg-backgroundAlt/70 p-5">
            <Image
              src="/brand/nocturne-mark.png"
              alt="Logo Nocturne"
              width={180}
              height={180}
              className="h-auto w-full object-contain"
              sizes="220px"
            />
          </div>
        </Reveal>
      </section>

      <section className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <Reveal>
          {hasInstagramUrl ? (
            <Link
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="cta-secondary w-full sm:w-auto"
            >
              Suivre Nocturne sur Instagram
            </Link>
          ) : (
            <span className="cta-secondary w-full cursor-not-allowed opacity-70 sm:w-auto">
              Suivre Nocturne sur Instagram
            </span>
          )}
        </Reveal>
        <Reveal delay={0.08}>
          <DownloadLink source="nocturnes_cta" className="cta-primary w-full sm:w-auto">
            Télécharger l&apos;app
          </DownloadLink>
        </Reveal>
      </section>
    </div>
  );
}
