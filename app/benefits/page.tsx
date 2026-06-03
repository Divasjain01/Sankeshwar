import type { Metadata } from "next";
import { BenefitsGrid } from "@/components/BenefitsGrid";
import { PageHero } from "@/components/PageHero";
import { SectionReveal } from "@/components/SectionReveal";

export const metadata: Metadata = {
  title: "Benefits of Filtered Groundnut Oil | Sankeshwar Foods",
  description:
    "Discover the everyday benefits of Sankeshwar filtered groundnut oil with responsible, educational, and heritage-rooted brand language."
};

export default function BenefitsPage() {
  return (
    <>
      <PageHero
        eyebrow="Health & Benefits"
        title="One oil, many reasons to feel good about everyday cooking."
        description="The tone stays responsible and practical, focusing on natural purity, familiarity, and kitchen confidence."
      />
      <BenefitsGrid />
      <SectionReveal className="content-section content-section--light">
        <div className="section-grid">
          <div>
            <h2>Responsible, warm, and useful benefit storytelling.</h2>
            <p>
              Sankeshwar speaks about filtered groundnut oil in a grounded way: natural goodness,
              traditional familiarity, and a sense of daily trust rather than overclaiming.
            </p>
          </div>
          <div className="heritage-grid">
            <article className="heritage-card">
              <span>Kitchen Confidence</span>
              <p>Designed for everyday Indian cooking habits with a familiar, balanced feel.</p>
            </article>
            <article className="heritage-card">
              <span>Honest Ingredients</span>
              <p>The message remains centered on purity, quality, and practical household trust.</p>
            </article>
          </div>
        </div>
      </SectionReveal>
    </>
  );
}
