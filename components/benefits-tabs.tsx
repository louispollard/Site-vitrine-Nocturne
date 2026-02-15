"use client";

import { KeyboardEvent, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

const tabs = [
  {
    id: "clients",
    label: "Clients",
    title: "Pour les clients",
    points: ["Économiser", "Découvrir", "Sortir plus simplement"]
  },
  {
    id: "bars",
    label: "Bars",
    title: "Pour les bars",
    points: ["Remplir les soirées", "Se différencier", "Mieux connaître sa clientèle"]
  }
] as const;

export function BenefitsTabs() {
  const [active, setActive] = useState<(typeof tabs)[number]["id"]>("clients");
  const prefersReducedMotion = useReducedMotion();

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>, currentIndex: number) {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") {
      return;
    }

    event.preventDefault();

    const nextIndex =
      event.key === "ArrowRight"
        ? (currentIndex + 1) % tabs.length
        : (currentIndex - 1 + tabs.length) % tabs.length;

    const nextTab = tabs[nextIndex];
    setActive(nextTab.id);
    document.getElementById(`tab-${nextTab.id}`)?.focus();
  }

  return (
    <div className="glass-card p-5 sm:p-7">
      <div
        role="tablist"
        aria-label="Pourquoi Nocturne"
        className="relative flex gap-2 rounded-full border border-white/10 bg-backgroundAlt/60 p-1"
      >
        {tabs.map((tab, index) => {
          const selected = tab.id === active;
          return (
            <button
              key={tab.id}
              role="tab"
              id={`tab-${tab.id}`}
              aria-selected={selected}
              aria-controls={`panel-${tab.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(tab.id)}
              onKeyDown={(event) => handleKeyDown(event, index)}
              className="relative z-10 flex-1 rounded-full px-4 py-2.5 text-sm font-semibold sm:text-base"
            >
              {selected ? (
                <motion.span
                  layoutId="tab-pill"
                  className="absolute inset-0 -z-10 rounded-full bg-pill-glow"
                  transition={
                    prefersReducedMotion
                      ? { duration: 0 }
                      : { type: "spring", bounce: 0.2, duration: 0.35 }
                  }
                />
              ) : null}
              <span className={selected ? "text-white" : "text-muted"}>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {tabs.map((tab) => {
        const selected = tab.id === active;
        return (
          <div
            key={tab.id}
            role="tabpanel"
            id={`panel-${tab.id}`}
            aria-labelledby={`tab-${tab.id}`}
            hidden={!selected}
            className="pt-6"
          >
            <h3 className="mb-3 text-2xl font-black text-foreground">{tab.title}</h3>
            <ul className="space-y-3 text-base text-foreground">
              {tab.points.map((point) => (
                <li
                  key={point}
                  className="flex items-center gap-3 rounded-xl bg-backgroundAlt/40 px-4 py-3.5"
                >
                  <span
                    className="inline-block h-2 w-2 rounded-full bg-pill-glow"
                    aria-hidden
                  />
                  {point}
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
}
