"use client";

import { useId, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

type FaqItem = {
  question: string;
  answer: string;
};

type FaqAccordionProps = {
  items: FaqItem[];
};

export function FaqAccordion({ items }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const idBase = useId();
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="space-y-3">
      {items.map((item, index) => {
        const panelId = `${idBase}-panel-${index}`;
        const buttonId = `${idBase}-button-${index}`;
        const isOpen = openIndex === index;

        return (
          <div key={item.question} className="glass-card overflow-hidden">
            <h3>
              <button
                id={buttonId}
                aria-controls={panelId}
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-base font-semibold sm:px-6 sm:py-5 sm:text-lg"
              >
                <span className="pr-3 leading-snug">{item.question}</span>
                <span
                  className={`inline-flex h-7 w-7 items-center justify-center rounded-full border border-border text-base text-brandMid transition-transform sm:h-8 sm:w-8 sm:text-lg ${
                    isOpen ? "rotate-45" : ""
                  }`}
                  aria-hidden
                >
                  {isOpen ? "−" : "+"}
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen ? (
                <motion.div
                  key="content"
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  initial={
                    prefersReducedMotion ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }
                  }
                  animate={{ height: "auto", opacity: 1 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                  transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.2 }}
                  className="overflow-hidden"
                >
                  <p className="px-5 pb-5 text-[0.98rem] leading-relaxed text-muted sm:px-6 sm:pb-6 sm:text-base">
                    {item.answer}
                  </p>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
