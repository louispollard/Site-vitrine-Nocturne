"use client";

import Image from "next/image";
import { KeyboardEvent, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const screens = [
  {
    id: "offres",
    label: "Offres",
    title: "Trouve une offre en quelques secondes.",
    description: "Offre, lieu et action en un seul écran.",
    image: "/app/offres-home.png",
    alt: "Capture d'écran Nocturne avec des offres du soir.",
    chips: ["Offres", "Événements", "Sur place"]
  },
  {
    id: "details",
    label: "Détail",
    title: "Vérifie l'offre avant de bouger.",
    description: "Le détail te dit quoi débloquer et quand en profiter.",
    image: "/app/offre-detail.png",
    alt: "Capture d'écran Nocturne avec le détail d'une offre.",
    chips: ["Détail", "Clair", "Action directe"]
  },
  {
    id: "qr",
    label: "QR code",
    title: "Débloque ton QR et présente-le au bar.",
    description: "Un QR nominatif, une validation sur place.",
    image: "/app/qr-code.png",
    alt: "Capture d'écran Nocturne affichant un QR code.",
    chips: ["QR nominatif", "Validation", "Simple"]
  },
  {
    id: "filtres",
    label: "Filtres",
    title: "Affiche ce qui t'intéresse vraiment.",
    description: "Tu filtres pour aller droit au bon plan du soir.",
    image: "/app/filtres.png",
    alt: "Capture d'écran Nocturne avec des filtres de catégories.",
    chips: ["Catégories", "Personnalisé", "Rapide"]
  },
  {
    id: "favoris",
    label: "Favoris",
    title: "Garde tes offres sous la main.",
    description: "Retrouve rapidement ce que tu veux revoir.",
    image: "/app/favoris.png",
    alt: "Capture d'écran Nocturne avec la page favoris.",
    chips: ["Favoris", "Revenir vite", "Organisé"]
  }
] as const;

type AppShowcaseProps = {
  title?: string;
  description?: string;
  initialScreen?: (typeof screens)[number]["id"];
};

export function AppShowcase({
  title = "Aperçu réel de l'app Nocturne",
  description = "Voici l'expérience dans l'app: découverte, détail, QR code et favoris.",
  initialScreen = "offres"
}: AppShowcaseProps) {
  const [active, setActive] = useState<(typeof screens)[number]["id"]>(initialScreen);
  const prefersReducedMotion = useReducedMotion();
  const current = screens.find((screen) => screen.id === active) ?? screens[0];

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    if (!["ArrowLeft", "ArrowRight"].includes(event.key)) {
      return;
    }

    event.preventDefault();
    const nextIndex =
      event.key === "ArrowRight"
        ? (index + 1) % screens.length
        : (index - 1 + screens.length) % screens.length;

    const next = screens[nextIndex];
    setActive(next.id);
    document.getElementById(`app-screen-tab-${next.id}`)?.focus();
  }

  return (
    <section className="glass-card overflow-hidden p-4 sm:p-8">
      <div className="grid gap-6 lg:grid-cols-[1fr_0.92fr] lg:items-center">
        <div className="order-2 space-y-4 lg:order-1 sm:space-y-5">
          <p className="section-kicker">Produit</p>
          <h2 className="section-title">{title}</h2>
          <p className="section-body">{description}</p>

          <div
            role="tablist"
            aria-orientation="horizontal"
            aria-label="Fonctions principales de l'application Nocturne"
            className="-mx-1 flex snap-x gap-2 overflow-x-auto px-1 pb-1 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0"
          >
            {screens.map((screen, index) => {
              const selected = screen.id === active;

              return (
                <button
                  key={screen.id}
                  id={`app-screen-tab-${screen.id}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls={`app-screen-panel-${screen.id}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActive(screen.id)}
                  onKeyDown={(event) => onKeyDown(event, index)}
                  className={`snap-start shrink-0 whitespace-nowrap rounded-2xl border px-3 py-2.5 text-left text-sm font-semibold transition-colors sm:whitespace-normal sm:px-4 sm:py-3 ${
                    selected
                      ? "border-brandMid/60 bg-backgroundAlt/80 text-white"
                      : "border-border/80 bg-backgroundAlt/55 text-muted hover:text-foreground"
                  }`}
                >
                  {screen.label}
                </button>
              );
            })}
          </div>

          <div className="-mx-1 flex snap-x gap-2 overflow-x-auto px-1 pb-1 sm:hidden">
            {screens.map((screen) => {
              const selected = screen.id === active;

              return (
                <button
                  key={`${screen.id}-preview`}
                  type="button"
                  onClick={() => setActive(screen.id)}
                  aria-label={`Afficher la capture ${screen.label}`}
                  className={`group relative h-16 w-12 shrink-0 overflow-hidden rounded-xl border transition ${
                    selected
                      ? "border-brandMid/70 ring-1 ring-brandMid/50"
                      : "border-white/15 opacity-85 hover:opacity-100"
                  }`}
                >
                  <Image
                    src={screen.image}
                    alt=""
                    aria-hidden="true"
                    width={52}
                    height={112}
                    className="h-full w-full object-cover"
                    sizes="48px"
                    quality={72}
                    loading="lazy"
                  />
                </button>
              );
            })}
          </div>

          {screens.map((screen) => {
            const selected = screen.id === active;

            if (!selected) {
              return (
                <div
                  key={screen.id}
                  id={`app-screen-panel-${screen.id}`}
                  role="tabpanel"
                  aria-labelledby={`app-screen-tab-${screen.id}`}
                  hidden
                />
              );
            }

            return (
              <motion.div
                key={screen.id}
                id={`app-screen-panel-${screen.id}`}
                role="tabpanel"
                aria-labelledby={`app-screen-tab-${screen.id}`}
                initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.22 }}
                className="rounded-2xl border border-white/10 bg-backgroundAlt/60 p-4 sm:p-5"
              >
                <h3 className="text-xl font-black leading-tight sm:text-2xl">{screen.title}</h3>
                <p className="mt-2 text-[0.98rem] text-muted sm:text-base">{screen.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {screen.chips.map((chip) => (
                    <span
                      key={chip}
                      className="rounded-full border border-border/90 bg-background/65 px-3 py-1 text-xs font-semibold text-foreground"
                    >
                      {chip}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="order-1 relative mx-auto w-full max-w-[300px] lg:order-2 lg:max-w-[360px]">
          <div className="pointer-events-none absolute -left-14 top-20 h-44 w-44 rounded-full bg-brandFrom/30 blur-3xl" />
          <div className="pointer-events-none absolute -right-10 bottom-16 h-44 w-44 rounded-full bg-brandTo/35 blur-3xl" />

          <div className="relative rounded-[2rem] border border-white/15 bg-black p-2 shadow-[0_22px_58px_rgba(4,7,18,0.68)] lg:rounded-[2.2rem]">
            <div className="relative overflow-hidden rounded-[1.7rem] lg:rounded-[1.9rem]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.99 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.99 }}
                  transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.24 }}
                >
                  <Image
                    src={current.image}
                    alt={current.alt}
                    width={416}
                    height={900}
                    className="h-auto w-full object-cover"
                    sizes="(max-width: 640px) 72vw, (max-width: 1024px) 42vw, 360px"
                    quality={78}
                  />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
