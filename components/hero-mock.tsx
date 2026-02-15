"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

const cards = [
  {
    title: "Découverte immédiate",
    text: "Offres et événements visibles dès l'ouverture."
  },
  {
    title: "Action rapide",
    text: "Tu choisis, tu débloques ton QR et tu profites."
  },
  {
    title: "Validation claire",
    text: "Le bar scanne, l'accès est validé."
  }
];

export function HeroMock() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="brand-outline relative isolate overflow-hidden rounded-[2rem] bg-hero-grid p-4 sm:p-8">
      <div className="pointer-events-none absolute -left-24 -top-24 h-56 w-56 rounded-full bg-brandFrom/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-16 -top-20 h-44 w-44 rounded-full bg-brandMid/25 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-28 right-10 h-64 w-64 rounded-full bg-brandTo/25 blur-3xl" />

      <motion.div
        className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-backgroundAlt/60 px-3 py-1 text-xs font-medium text-muted sm:mb-6"
        initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
        animate={prefersReducedMotion ? {} : { opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
      >
        Expérience dans l&apos;app
      </motion.div>

      <div className="relative grid gap-3 md:grid-cols-[0.92fr_1.08fr] md:gap-4">
        <motion.article
          initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.35 }}
          className="mx-auto w-full max-w-[240px] sm:max-w-[280px]"
        >
          <div className="rounded-[1.8rem] border border-white/15 bg-black p-2 shadow-[0_18px_44px_rgba(4,7,18,0.66)] sm:rounded-[2rem] sm:shadow-[0_22px_60px_rgba(4,7,18,0.66)]">
            <div className="overflow-hidden rounded-[1.45rem] sm:rounded-[1.65rem]">
              <Image
                src="/app/offres-home.png"
                alt="Aperçu de l'application Nocturne avec les offres du soir."
                width={416}
                height={900}
                className="h-auto w-full object-cover"
                priority
                sizes="(max-width: 768px) 65vw, 280px"
                quality={80}
              />
            </div>
          </div>
        </motion.article>

        <motion.article
          initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={prefersReducedMotion ? { duration: 0 } : { delay: 0.1, duration: 0.35 }}
          className="rounded-3xl border border-white/10 bg-backgroundAlt/72 p-4 backdrop-blur sm:p-5"
        >
          <div className="mb-4 flex items-center justify-between gap-3">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-brandFrom/90">
              Ce que tu retrouves
            </p>
            <span className="rounded-full border border-white/15 px-2.5 py-1 text-[11px] text-muted">
              App Nocturne
            </span>
          </div>

          <div className="space-y-3">
            {cards.map((card, idx) => (
              <motion.div
                key={card.title}
              initial={prefersReducedMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={
                prefersReducedMotion ? { duration: 0 } : { delay: idx * 0.07, duration: 0.28 }
              }
                className={`rounded-2xl border border-white/10 bg-background/62 p-3 sm:p-4 ${
                  idx === 2 ? "hidden sm:block" : ""
                }`}
              >
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-brandMid">
                  {card.title}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-foreground/95">{card.text}</p>
              </motion.div>
            ))}
          </div>
        </motion.article>
      </div>
    </div>
  );
}
