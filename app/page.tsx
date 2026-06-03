import { BenefitsGrid } from "@/components/BenefitsGrid";
import { ContactForm } from "@/components/ContactForm";
import { GalleryGrid } from "@/components/GalleryGrid";
import { HeroExperience } from "@/components/HeroExperience";
import { ProcessStory } from "@/components/ProcessStory";
import { ProductShowcase } from "@/components/ProductShowcase";
import { QuoteCarousel } from "@/components/QuoteCarousel";
import { SectionReveal } from "@/components/SectionReveal";
import { blogPosts, heritagePoints } from "@/data/siteContent";

export default function HomePage() {
  return (
    <>
      <HeroExperience />

      <SectionReveal className="content-section content-section--light">
        <div className="section-grid">
          <div>
            <span className="eyebrow">A Legacy Pressed with Patience</span>
            <h2>Quiet premium confidence, built over decades.</h2>
            <p>
              Sankeshwar Foods & Beverages carries the feeling of a trusted kitchen tradition:
              steady, grounded, and made with care rather than noise. The story is about
              consistency, honest sourcing, and a calm belief that quality never needs to shout.
            </p>
          </div>
          <div className="heritage-grid">
            {heritagePoints.map((point) => (
              <article key={point.label} className="heritage-card">
                <span>{point.label}</span>
                <p>{point.value}</p>
              </article>
            ))}
          </div>
        </div>
      </SectionReveal>

      <ProductShowcase />
      <BenefitsGrid />
      <QuoteCarousel />
      <ProcessStory />

      <SectionReveal className="content-section content-section--light">
        <div className="section-heading">
          <span className="eyebrow">Recipes & Knowledge</span>
          <h2>Editorial content designed for a food brand with depth.</h2>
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
