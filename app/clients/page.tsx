import type { Metadata } from "next";
import { AppShowcase } from "@/components/app-showcase";
import { DownloadLink } from "@/components/download-link";
import { FaqAccordion } from "@/components/faq-accordion";
import { Reveal } from "@/components/reveal";
import { SITE_URL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Clients",
  description:
    "Pour les clients: découvre des offres et événements dans des bars, puis profite sur place avec Nocturne.",
  alternates: {
    canonical: "/clients"
  },
  openGraph: {
    title: "Nocturne Clients | Savoir où sortir",
    description:
      "Des offres et événements dans des bars, accessibles via Nocturne.",
    url: `${SITE_URL.replace(/\/$/, "")}/clients`,
    images: ["/og.jpg"]
  },
  twitter: {
    card: "summary_large_image",
    title: "Nocturne Clients | Savoir où sortir",
    description:
      "Des offres et événements dans des bars, accessibles via Nocturne.",
    images: ["/og.jpg"]
  }
};

const clientsFaq = [
  {
    question: "C’est gratuit ?",
    answer: "Oui, l’app est gratuite pour les clients."
  },
  {
    question: "Le QR code sert à quoi ?",
    answer:
      "Le QR code nominatif permet au bar de valider ton accès à une offre ou un événement."
  },
  {
    question: "Je peux venir avec des amis ?",
    answer: "Oui."
  }
];

const steps = ["Découvrir", "Débloquer", "Scanner"];

const highlights = [
  "Offres exclusives",
  "Événements",
  "Bonnes adresses",
  "Suivre tes amis (avec leur accord)"
];

export default function ClientsPage() {
  return (
    <div className="page-shell page-shell-home">
      <section className="brand-outline relative overflow-hidden rounded-[2rem] bg-hero-grid p-8 sm:p-10">
        <div className="pointer-events-none absolute -left-20 top-0 h-44 w-44 rounded-full bg-brandFrom/20 blur-3xl" />
        <div className="pointer-events-none absolute -right-10 bottom-0 h-40 w-40 rounded-full bg-brandMid/20 blur-3xl" />
        <Reveal className="relative space-y-7">
          <p className="section-kicker">Pour les clients</p>
          <h1 className="font-display max-w-4xl text-4xl font-black leading-[1.04] sm:text-6xl lg:text-[4rem]">
            Savoir où sortir. Dépenser moins. Profiter plus.
          </h1>
          <p className="section-body max-w-3xl">
            Des offres et événements dans des bars, accessibles via Nocturne.
          </p>
          <div className="flex flex-wrap gap-2">
            <span className="chip">App gratuite</span>
            <span className="chip">QR code nominatif</span>
            <span className="chip">Validation sur place</span>
          </div>
          <DownloadLink source="clients_hero" className="cta-primary w-full sm:w-auto">
            Télécharger l&apos;app
          </DownloadLink>
          <p className="text-sm text-muted">
            iPhone: App Store. Android: Google Play.
          </p>
        </Reveal>
      </section>

      <section className="section-wrap">
        <Reveal>
          <AppShowcase
            title="L'expérience Nocturne, côté clients"
            description="Tu vois les offres, tu consultes le détail, tu présentes ton QR code."
            initialScreen="details"
          />
        </Reveal>
      </section>

      <section className="section-wrap">
        <Reveal>
          <h2 className="section-title">Comment ça marche</h2>
        </Reveal>
        <div className="grid gap-4 md:grid-cols-3">
          {steps.map((step, index) => (
            <Reveal key={step} delay={index * 0.07}>
              <article className="glass-card h-full p-6">
                <p className="section-kicker">Étape {index + 1}</p>
                <h3 className="mt-4 text-2xl font-black">{step}</h3>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section-wrap">
        <Reveal>
          <h2 className="section-title">Ce que tu trouves sur Nocturne</h2>
        </Reveal>
        <div className="grid gap-4 sm:grid-cols-2">
          {highlights.map((item, index) => (
            <Reveal key={item} delay={index * 0.05}>
              <article className="glass-card h-full p-6 sm:p-7">
                <h3 className="text-2xl font-black">{item}</h3>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="brand-outline rounded-[2rem] bg-hero-grid p-7 sm:p-10">
        <Reveal className="space-y-5">
          <p className="section-kicker">Téléchargement</p>
          <h2 className="section-title">Tu peux commencer maintenant.</h2>
          <p className="text-base text-muted sm:text-lg">
            Ouvre l&apos;app et retrouve les offres du soir.
          </p>
          <DownloadLink source="clients_final" className="cta-primary w-full sm:w-auto">
            Télécharger l&apos;app
          </DownloadLink>
        </Reveal>
      </section>

      <section className="section-wrap">
        <Reveal>
          <h2 className="section-title">FAQ clients</h2>
        </Reveal>
        <Reveal delay={0.06}>
          <FaqAccordion items={clientsFaq} />
        </Reveal>
      </section>
    </div>
  );
}
