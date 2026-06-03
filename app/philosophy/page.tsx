import { HeritageStatement } from "@/components/HeritageStatement";
import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { QuoteCarousel } from "@/components/QuoteCarousel";
import { SectionReveal } from "@/components/SectionReveal";
import { quotes } from "@/data/quotes";

export const metadata: Metadata = {
  title: "Brand Philosophy | Sankeshwar Foods",
  description:
    "Read the guiding philosophy behind Sankeshwar's heritage-rich, calm, and premium filtered groundnut oil brand voice."
};

export default function PhilosophyPage() {
  return (
    <>
      <PageHero
        eyebrow="Brand Philosophy"
        title="Calm words. Honest ingredients. Timeless direction."
        description="Sankeshwar's philosophy is less about marketing volume and more about belief, memory, and the values that make a brand dependable."
      />
      <HeritageStatement />
      <QuoteCarousel />
      <SectionReveal className="content-section">
        <div className="quote-stack">
          {quotes.map((quote) => (
            <article key={quote}>
              <span>Brand Line</span>
              <p>“{quote}”</p>
            </article>
          ))}
        </div>
      </SectionReveal>
    </>
  );
}
