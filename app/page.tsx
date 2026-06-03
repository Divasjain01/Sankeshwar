import { BenefitsGrid } from "@/components/BenefitsGrid";
import { ContactForm } from "@/components/ContactForm";
import { GalleryGrid } from "@/components/GalleryGrid";
import { HeritageStatement } from "@/components/HeritageStatement";
import { HeroExperience } from "@/components/HeroExperience";
import { LaunchFilmSection } from "@/components/LaunchFilmSection";
import { ProcessStory } from "@/components/ProcessStory";
import { ProductShowcase } from "@/components/ProductShowcase";
import { SectionReveal } from "@/components/SectionReveal";
import { blogPosts } from "@/data/siteContent";

export default function HomePage() {
  return (
    <>
      <HeroExperience />

      <SectionReveal className="pour-section">
        <div className="section-grid section-grid--visual">
          <div>
            <span className="eyebrow">Pure Health / Pure Taste</span>
            <h2>The pour that turns a kitchen staple into a launch moment.</h2>
            <p>
              Built around the new 1L creative, the experience leads with freshness, clarity,
              and a calm confidence that feels more campaign than catalogue.
            </p>
          </div>
          <div className="pour-points">
            <article className="heritage-card">
              <span>1L Bottle</span>
              <p>Made for clean daily use, premium shelves, and ingredient-led cooking moments.</p>
            </article>
            <article className="heritage-card">
              <span>Visual First</span>
              <p>Less brochure, more poster-led storytelling with large imagery and purposeful motion.</p>
            </article>
          </div>
        </div>
      </SectionReveal>

      <ProductShowcase />
      <BenefitsGrid />
      <HeritageStatement />
      <LaunchFilmSection />
      <ProcessStory />

      <SectionReveal className="content-section content-section--light content-section--compact">
        <div className="section-heading">
          <span className="eyebrow">Recipes & Knowledge</span>
          <h2>Editorial content that supports the product story without overpowering it.</h2>
        </div>
        <div className="blog-grid">
          {blogPosts.map((post) => (
            <article key={post.title} className="blog-card">
              <span>{post.category}</span>
              <h3>{post.title}</h3>
              <p>{post.excerpt}</p>
            </article>
          ))}
        </div>
      </SectionReveal>

      <GalleryGrid />
      <ContactForm />
    </>
  );
}
