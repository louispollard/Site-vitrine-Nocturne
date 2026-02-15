"use client";

import { KeyboardEvent, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

const lanes = [
  {
    id: "offres",
    label: "Offres",
    title: "Offres du soir",
    description: "Vois rapidement les offres actives et ce qu&apos;il faut montrer sur place.",
    chips: ["Simple", "Visible", "QR code"]
  },
  {
    id: "evenements",
    label: "Événements",
    title: "Événements ponctuels",
    description: "Repère les moments spéciaux et garde une vue claire sur la soirée.",
    chips: ["Sorties", "Ambiance", "Sur place"]
  },
  {
    id: "lieux",
    label: "Lieux",
    title: "Lieux à suivre",
    description: "Retrouve les bars qui bougent et ceux que tu veux revisiter.",
    chips: ["Découverte", "Favoris", "Avec tes amis"]
  }
] as const;

export function NightFeed() {
  const [active, setActive] = useState<(typeof lanes)[number]["id"]>("offres");
  const prefersReducedMotion = useReducedMotion();

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    if (!["ArrowLeft", "ArrowRight"].includes(event.key)) {
      return;
    }

    event.preventDefault();
    const nextIndex =
      event.key === "ArrowRight"
        ? (index + 1) % lanes.length
        : (index - 1 + lanes.length) % lanes.length;

    const next = lanes[nextIndex];
    setActive(next.id);
    document.getElementById(`lane-tab-${next.id}`)?.focus();
  }

  const current = lanes.find((lane) => lane.id === active) ?? lanes[0];

  return (
    <div className="glass-card p-5 sm:p-7">
      <div
        role="tablist"
        aria-label="Explorer ce soir"
        className="grid gap-2 rounded-2xl border border-white/10 bg-backgroundAlt/65 p-2 sm:grid-cols-3"
      >
        {lanes.map((lane, index) => {
          const selected = lane.id === active;

          return (
            <button
              key={lane.id}
              id={`lane-tab-${lane.id}`}
              role="tab"
              aria-selected={selected}
              aria-controls={`lane-panel-${lane.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(lane.id)}
              onKeyDown={(event) => onKeyDown(event, index)}
              className={`relative rounded-xl px-4 py-3 text-left text-sm font-semibold transition-colors ${
                selected ? "text-white" : "text-muted hover:text-foreground"
              }`}
            >
              {selected ? (
                <motion.span
                  layoutId="lane-highlight"
                  className="absolute inset-0 -z-10 rounded-xl bg-pill-glow"
                  transition={
                    prefersReducedMotion
                      ? { duration: 0 }
                      : { type: "spring", bounce: 0.2, duration: 0.35 }
                  }
                />
              ) : null}
              {lane.label}
            </button>
          );
        })}
      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-[1.2fr_1fr]">
        <motion.article
          key={current.id}
          role="tabpanel"
          id={`lane-panel-${current.id}`}
          aria-labelledby={`lane-tab-${current.id}`}
          initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.25 }}
          className="rounded-2xl border border-white/10 bg-backgroundAlt/55 p-5"
        >
          <p className="section-kicker">Explorer ce soir</p>
          <h3 className="mt-4 font-display text-3xl font-black leading-tight">{current.title}</h3>
          <p className="mt-3 text-base leading-relaxed text-muted">{current.description}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {current.chips.map((chip) => (
              <span
                key={chip}
                className="rounded-full border border-border/90 bg-background/60 px-3 py-1 text-xs font-semibold text-foreground"
              >
                {chip}
              </span>
            ))}
          </div>
        </motion.article>

        <motion.article
          key={`${current.id}-qr`}
          initial={prefersReducedMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.25 }}
          className="brand-outline rounded-2xl bg-hero-grid p-5"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-brandFrom">Nocturne</p>
          <div className="mt-4 rounded-xl border border-white/15 bg-backgroundAlt/80 p-4">
            <p className="text-sm font-semibold">QR code nominatif</p>
            <p className="mt-1 text-sm text-muted">Débloqué dans l&apos;app, présenté sur place.</p>
          </div>
          <div className="mt-4 grid grid-cols-4 gap-1.5">
            {Array.from({ length: 16 }).map((_, index) => (
              <span
                key={index}
                className={`h-4 rounded-sm ${index % 2 === 0 ? "bg-foreground" : "bg-brandMid"}`}
              />
            ))}
          </div>
        </motion.article>
      </div>
    </div>
  );
}
