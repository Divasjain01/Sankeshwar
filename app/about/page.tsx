import type { Metadata } from "next";
import { HeritageStatement } from "@/components/HeritageStatement";
import { PageHero } from "@/components/PageHero";
import { SectionReveal } from "@/components/SectionReveal";

export const metadata: Metadata = {
  title: "About Sankeshwar Foods | Heritage Groundnut Oil Brand",
  description:
    "Learn about Sankeshwar Foods and its 50+ year legacy of filtered groundnut oil, trust, and traditional food wisdom."
};

const timeline = [
  { year: "1970s", title: "Early Trust", text: "Rooted in household familiarity and ingredient integrity." },
  { year: "1990s", title: "Expanding Presence", text: "Growing through steady quality and word-of-mouth confidence." },
  { year: "Today", title: "Premium Reframing", text: "A heritage brand expressed with editorial polish and digital confidence." }
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="A heritage of trust, filtered through time."
        description="Sankeshwar is built on continuity, traditional food wisdom, and the belief that enduring quality creates its own quiet authority."
      />
      <SectionReveal className="content-section content-section--light">
        <div className="section-grid">
          <div>
            <h2>Our story is measured in patient consistency.</h2>
            <p>
              The brand carries the values of careful sourcing, familiar taste, and a process shaped
              by generations of practical understanding.
            </p>
          </div>
          <div className="quote-stack">
            <article>
              <span>Founder Philosophy</span>
              <p>Honest ingredients, dependable quality, and a business built on trust rather than noise.</p>
            </article>
            <article>
              <span>Family Legacy</span>
              <p>A kitchen-first mindset that values tradition, continuity, and calm premium confidence.</p>
            </article>
          </div>
        </div>
      </SectionReveal>
      <HeritageStatement />
      <SectionReveal className="content-section">
        <div className="section-heading">
          <span className="eyebrow">Timeline</span>
          <h2>More than five decades of quiet wisdom.</h2>
        </div>
        <div className="process-grid">
          {timeline.map((item) => (
            <article key={item.year} className="process-card">
              <strong>{item.year}</strong>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </SectionReveal>
    </>
  );
}
