"use client";

import { quotes } from "@/data/quotes";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { SectionReveal } from "./SectionReveal";

export function QuoteCarousel() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActive((current) => (current + 1) % quotes.length);
    }, 3800);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <SectionReveal className="content-section content-section--dense">
      <div className="section-heading">
        <span className="eyebrow">Brand Philosophy</span>
        <h2>Words that feel like the brand itself.</h2>
      </div>
      <div className="quote-carousel">
        <AnimatePresence mode="wait">
          <motion.article
            key={quotes[active]}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.45 }}
          >
            “{quotes[active]}”
          </motion.article>
        </AnimatePresence>
        <div className="quote-dots">
          {quotes.map((quote, index) => (
            <button
              key={quote}
              type="button"
              aria-label={`Show quote ${index + 1}`}
              className={index === active ? "is-active" : ""}
              onClick={() => setActive(index)}
            />
          ))}
        </div>
      </div>
    </SectionReveal>
  );
}
