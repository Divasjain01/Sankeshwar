import { products } from "@/data/products";
import { SectionReveal } from "./SectionReveal";
import { MagneticButton } from "./MagneticButton";

export function ProductShowcase() {
  return (
    <SectionReveal className="content-section">
      <div className="section-heading">
        <span className="eyebrow">Product Formats</span>
        <h2>Campaign-style product storytelling, not commodity presentation.</h2>
      </div>
      <div className="product-grid">
        {products.map((product) => (
          <article key={product.name} className={`product-card product-card--${product.accent}`}>
            <span className="product-pill">{product.format}</span>
            <h3>{product.name}</h3>
            <p>{product.description}</p>
            <small>{product.note}</small>
            <MagneticButton href="/products" variant="secondary">
              View Details
            </MagneticButton>
          </article>
        ))}
      </div>
    </SectionReveal>
  );
}
