import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { BarsContactForm } from "@/components/bars-contact-form";
import { FaqAccordion } from "@/components/faq-accordion";
import { Reveal } from "@/components/reveal";
import { SITE_URL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Bars",
  description:
    "Pour les bars: publiez des offres et événements visibles sur Nocturne. Gratuit pour le moment.",
  alternates: {
    canonical: "/bars"
  },
  openGraph: {
    title: "Nocturne Bars | Attirez du monde quand vous en avez besoin",
    description:
      "Publiez des offres et événements visibles sur Nocturne. Gratuit pour le moment.",
    url: `${SITE_URL.replace(/\/$/, "")}/bars`,
    images: ["/og.jpg"]
  },
  twitter: {
    card: "summary_large_image",
    title: "Nocturne Bars | Attirez du monde quand vous en avez besoin",
    description:
      "Publiez des offres et événements visibles sur Nocturne. Gratuit pour le moment.",
    images: ["/og.jpg"]
  }
};

const barsFaq = [
  {
    question: "Est-ce que ça prend du temps ?",
    answer:
      "Le parcours est pensé pour rester simple : une offre publiée, un QR à scanner, puis un suivi clair."
  },
  {
    question: "Comment je publie ?",
    answer:
      "On vous guide sur la mise en place, puis vous publiez vos offres et événements dans l&apos;outil prévu."
  },
  {
    question: "Je peux tester sans engagement ?",
    answer: "Oui, on vous accompagne pour le démarrage."
  }
];

const benefits = [
  "Remplir les creux",
  "Créer un réflexe de visite",
  "Valoriser votre lieu",
  "Suivre l’activité via les scans"
];

const timeline = [
  "Vous créez une offre",
  "Les clients la voient et débloquent un QR",
  "Vous scannez",
  "Vous recontactez votre audience (si vous le souhaitez)"
];

const launchItems = [
  "Le nom de votre établissement",
  "Votre contact principal",
  "Votre besoin du moment"
];

export default function BarsPage() {
  return (
    <div className="page-shell page-shell-home">
      <section className="brand-outline relative overflow-hidden rounded-[2rem] bg-hero-grid p-8 sm:p-10">
        <div className="pointer-events-none absolute -left-16 top-0 h-44 w-44 rounded-full bg-brandFrom/20 blur-3xl" />
        <div className="pointer-events-none absolute -right-16 bottom-0 h-44 w-44 rounded-full bg-brandTo/20 blur-3xl" />

        <Reveal className="relative space-y-7">
          <p className="section-kicker">Pour les bars</p>
          <h1 className="font-display max-w-4xl text-4xl font-black leading-[1.04] sm:text-6xl lg:text-[4rem]">
            Attirez du monde quand vous en avez besoin.
          </h1>
          <p className="section-body max-w-4xl">
            Publiez des offres et événements visibles sur Nocturne. Les clients débloquent un QR code. Vous scannez,
            c&apos;est tracé.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full border border-brandMid/40 bg-backgroundAlt/55 px-4 py-1.5 text-sm font-semibold text-foreground">
              Gratuit pour le moment.
            </span>
            <Link href="#formulaire" className="cta-primary w-full sm:w-auto">
              Demander une démo
            </Link>
          </div>
        </Reveal>
      </section>

      <section className="glass-card space-y-5 p-7 sm:p-9">
        <Reveal>
          <p className="section-kicker">Démarrage rapide</p>
          <h2 className="section-title">Préparez votre demande en une minute.</h2>
        </Reveal>
        <div className="grid gap-3 md:grid-cols-3">
          {launchItems.map((item, index) => (
            <Reveal key={item} delay={index * 0.05}>
              <article className="rounded-2xl border border-white/10 bg-backgroundAlt/60 p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-brandFrom">Point {index + 1}</p>
                <p className="mt-3 text-lg font-semibold leading-snug">{item}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section-wrap">
        <Reveal>
          <h2 className="section-title">Bénéfices bars</h2>
        </Reveal>
        <div className="grid gap-4 sm:grid-cols-2">
          {benefits.map((item, index) => (
            <Reveal key={item} delay={index * 0.06}>
              <article className="glass-card h-full p-6 sm:p-7">
                <h3 className="text-2xl font-black">{item}</h3>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section-wrap">
        <Reveal>
          <h2 className="section-title">Comment ça marche côté bar</h2>
        </Reveal>

        <ol className="grid gap-3 md:grid-cols-2">
          {timeline.map((item, index) => (
            <Reveal key={item} delay={index * 0.05}>
              <li className="glass-card flex h-full items-start gap-4 p-5 sm:p-6">
                <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-pill-glow text-sm font-bold text-white">
                  {index + 1}
                </span>
                <span className="text-lg font-semibold leading-snug">{item}</span>
              </li>
            </Reveal>
          ))}
        </ol>
      </section>

      <section className="glass-card grid gap-6 p-6 sm:p-8 lg:grid-cols-[1fr_0.8fr] lg:items-center">
        <Reveal className="space-y-4">
          <p className="section-kicker">Validation</p>
          <h2 className="section-title">Le client présente son QR. Vous validez sur place.</h2>
          <p className="text-base leading-relaxed text-muted sm:text-lg">
            Le parcours reste lisible pour votre équipe: offre active, QR débloqué, scan rapide.
          </p>
          <Link href="#formulaire" className="cta-primary w-full sm:w-fit">
            Demander une démo
          </Link>
        </Reveal>

        <Reveal delay={0.08} className="mx-auto w-full max-w-[320px]">
          <div className="rounded-[2rem] border border-white/15 bg-black p-2 shadow-[0_20px_58px_rgba(3,7,18,0.66)]">
            <div className="overflow-hidden rounded-[1.65rem]">
              <Image
                src="/app/qr-code.png"
                alt="Capture de l'application Nocturne montrant le QR code présenté au bar."
                width={416}
                height={900}
                className="h-auto w-full object-cover"
                sizes="(max-width: 640px) 72vw, 320px"
              />
            </div>
          </div>
        </Reveal>
      </section>

      <section id="formulaire" className="section-wrap scroll-mt-28">
        <Reveal>
          <h2 className="section-title">Prendre rendez-vous</h2>
          <p className="text-base text-muted">
            Décrivez votre établissement en quelques lignes.
          </p>
        </Reveal>
        <Reveal delay={0.07}>
          <BarsContactForm />
        </Reveal>
      </section>

      <section className="section-wrap">
        <Reveal>
          <h2 className="section-title">FAQ bars</h2>
        </Reveal>
        <Reveal delay={0.06}>
          <FaqAccordion items={barsFaq} />
        </Reveal>
      </section>
    </div>
  );
}
