import type { Metadata } from "next";
import Link from "next/link";
import { AppShowcase } from "@/components/app-showcase";
import { BenefitsTabs } from "@/components/benefits-tabs";
import { FaqAccordion } from "@/components/faq-accordion";
import { HeroMock } from "@/components/hero-mock";
import { Reveal } from "@/components/reveal";
import { DownloadLink } from "@/components/download-link";
import { SITE_URL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Accueil",
  description:
    "Nocturne. Les meilleures offres du soir, dans les bars. Découvre des offres et événements, puis profite sur place avec ton QR code.",
  alternates: {
    canonical: "/"
  },
  openGraph: {
    title: "Nocturne | Les meilleures offres du soir",
    description:
      "Découvre des offres et événements, débloque ton QR code, profite sur place.",
    url: SITE_URL,
    images: ["/og.jpg"]
  },
  twitter: {
    card: "summary_large_image",
    title: "Nocturne | Les meilleures offres du soir",
    description:
      "Découvre des offres et événements, débloque ton QR code, profite sur place.",
    images: ["/og.jpg"]
  }
};

const homeFaq = [
  {
    question: "C’est payant ?",
    answer:
      "Pour les bars : gratuit pour le moment. Pour les clients : l’app est gratuite."
  },
  {
    question: "Comment je profite d’une offre ?",
    answer:
      "Tu découvres une offre dans l’app, tu débloques ton QR code puis tu le présentes sur place."
  },
  {
    question: "Est-ce que je dois montrer quelque chose ?",
    answer: "Oui, ton QR code nominatif sert de preuve sur place."
  },
  {
    question: "Nocturne remplace-t-il le bar ?",
    answer:
      "Non. Nocturne donne accès à des offres et événements, l’expérience se passe dans le bar."
  }
];

const steps = [
  "Tu découvres",
  "Tu débloques ton QR code",
  "Le bar scanne, tu profites"
];

const valueChips = [
  { label: "App gratuite côté clients", mobileOnly: false },
  { label: "QR code nominatif", mobileOnly: false },
  { label: "Bars gratuits pour le moment", mobileOnly: true }
];

export default function HomePage() {
  return (
    <div className="page-shell page-shell-home">
      <section className="grid items-center gap-12 lg:grid-cols-[1.12fr_1fr]">
        <Reveal className="space-y-7">
          <p className="section-kicker">App Nocturne</p>
          <h1 className="font-display text-4xl font-black leading-[1.02] sm:text-6xl lg:text-[4.35rem]">
            Nocturne. Les meilleures offres du soir, dans les bars.
          </h1>
          <p className="section-body max-w-2xl">
            Découvre des offres et événements, débloque ton QR code, profite sur place.
          </p>

          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <DownloadLink source="home_hero" className="cta-primary w-full sm:w-auto">
              Télécharger l&apos;app
            </DownloadLink>
            <Link href="/bars" className="cta-secondary w-full sm:w-auto">
              Je suis un bar
            </Link>
          </div>
          <p className="text-sm text-muted">
            iPhone: App Store. Android: Google Play.
          </p>

          <div className="flex flex-wrap gap-2">
            {valueChips.map((chip) => (
              <span
                key={chip.label}
                className={`chip ${chip.mobileOnly ? "hidden sm:inline-flex" : ""}`}
              >
                {chip.label}
              </span>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <HeroMock />
        </Reveal>
      </section>

      <section className="section-wrap">
        <Reveal delay={0.05}>
          <AppShowcase
            title="Aperçu réel de l'app Nocturne"
            description="Découvre le parcours complet: offre, détail, QR code, filtres et favoris."
          />
        </Reveal>
      </section>

      <section className="section-wrap">
        <Reveal>
          <h2 className="section-title">Comment ça marche</h2>
        </Reveal>
        <div className="grid gap-4 md:grid-cols-3">
          {steps.map((item, index) => (
            <Reveal key={item} delay={index * 0.07}>
              <article className="glass-card h-full p-6">
                <p className="section-kicker">Étape {index + 1}</p>
                <h3 className="mt-4 text-2xl font-bold leading-snug">{item}</h3>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section-wrap">
        <Reveal>
          <h2 className="section-title">Pour qui</h2>
        </Reveal>
        <div className="grid gap-4 md:grid-cols-2">
          <Reveal>
            <article className="glass-card h-full p-7">
              <p className="section-kicker">Clients</p>
              <h3 className="mt-4 text-3xl font-black">Sortir avec plus de clarté.</h3>
              <p className="mt-3 text-base leading-relaxed text-muted">
                Trouve des offres et événements, puis profite en quelques gestes.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/clients" className="cta-secondary w-full px-5 py-2.5 text-sm sm:w-auto">
                  Espace clients
                </Link>
              </div>
            </article>
          </Reveal>

          <Reveal delay={0.08}>
            <article className="glass-card h-full p-7">
              <p className="section-kicker">Bars</p>
              <h3 className="mt-4 text-3xl font-black">Activer vos soirées au bon moment.</h3>
              <p className="mt-3 text-base leading-relaxed text-muted">
                Publiez des offres et événements visibles sur Nocturne.
              </p>
              <Link href="/bars" className="cta-secondary mt-6 w-full px-5 py-2.5 text-sm sm:w-auto">
                Voir l&apos;espace bars
              </Link>
            </article>
          </Reveal>
        </div>
      </section>

      <section className="section-wrap">
        <Reveal>
          <h2 className="section-title">Pourquoi Nocturne</h2>
        </Reveal>
        <Reveal delay={0.06}>
          <BenefitsTabs />
        </Reveal>
      </section>

      <section className="glass-card space-y-4 p-7 sm:p-10">
        <Reveal>
          <p className="section-kicker">Nocturnes</p>
          <h2 className="mt-4 text-3xl font-black sm:text-4xl">
            Aucune Nocturne programmée pour le moment.
          </h2>
          <p className="mt-3 text-base text-muted">Reviens bientôt sur cette page pour les prochaines dates.</p>
          <Link href="/nocturnes" className="cta-secondary mt-5 px-5 py-2.5 text-sm">
            Voir la page Nocturnes
          </Link>
        </Reveal>
      </section>

      <section className="section-wrap">
        <Reveal>
          <h2 className="section-title">FAQ</h2>
        </Reveal>
        <Reveal delay={0.06}>
          <FaqAccordion items={homeFaq} />
        </Reveal>
      </section>

      <section className="brand-outline relative overflow-hidden rounded-[2rem] bg-hero-grid p-8 text-center sm:p-12">
        <div className="pointer-events-none absolute -left-10 top-0 h-40 w-40 rounded-full bg-brandFrom/20 blur-3xl" />
        <div className="pointer-events-none absolute -right-10 bottom-0 h-44 w-44 rounded-full bg-brandTo/20 blur-3xl" />
        <Reveal className="relative space-y-5">
          <h2 className="text-3xl font-black sm:text-5xl">Télécharger Nocturne</h2>
          <p className="mx-auto max-w-xl text-base text-muted sm:text-lg">
            Ouvre l&apos;app et profite sur place.
          </p>
          <div className="flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <DownloadLink source="home_final" className="cta-primary w-full sm:w-auto">
              Télécharger l&apos;app
            </DownloadLink>
            <Link href="/clients" className="cta-secondary w-full sm:w-auto">
              Voir l&apos;espace clients
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
