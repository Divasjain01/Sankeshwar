import Image from "next/image";
import { products } from "@/data/products";
import { SectionReveal } from "./SectionReveal";
import { MagneticButton } from "./MagneticButton";

export function ProductShowcase() {
  return (
    <SectionReveal className="product-reveal">
      <div className="section-heading section-heading--center">
        <span className="eyebrow">Product Reveal</span>
        <h2>Two formats. One confident, heritage-rich product world.</h2>
      </div>
      <div className="product-editorial-grid">
        {products.map((product) => (
          <article key={product.name} className={`product-editorial product-editorial--${product.accent}`}>
            <div className="product-editorial__word">{product.backgroundWord}</div>
            <div className="product-editorial__copy">
              <span className="product-pill">{product.format}</span>
              <h3>{product.name}</h3>
              <p>{product.description}</p>
              <small>{product.note}</small>
              <div className="product-editorial__actions">
                <MagneticButton href={product.buyHref} target="_blank">
                  {product.buyCta}
                </MagneticButton>
                <MagneticButton href={product.enquiryHref} target="_blank" variant="secondary">
                  {product.enquiryCta}
                </MagneticButton>
              </div>
            </div>
            <div className="product-editorial__media">
              <Image
                src={product.imageSrc}
                alt={product.name}
                width={1080}
                height={1080}
                sizes="(max-width: 1180px) 100vw, 48vw"
              />
            </div>
          </article>
        ))}
      </div>
    </SectionReveal>
  );
}
