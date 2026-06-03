import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { ProductShowcase } from "@/components/ProductShowcase";
import { SectionReveal } from "@/components/SectionReveal";
import { productComparison } from "@/data/products";

export const metadata: Metadata = {
  title: "Sankeshwar Products | Bottle, Pouch, and Tin Groundnut Oil Formats",
  description:
    "Explore Sankeshwar groundnut oil in bottle, pouch, and tin formats with premium presentation and practical everyday cooking notes."
};

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="Product Formats"
        title="Built for modern kitchens, anchored in traditional quality."
        description="Each format is presented like a campaign piece: clean, dimensional, and intentionally premium."
      />
      <ProductShowcase />
      <SectionReveal className="content-section content-section--light">
        <div className="section-heading">
          <span className="eyebrow">Usage Notes</span>
          <h2>Premium structure with practical household clarity.</h2>
        </div>
        <div className="quote-stack">
          {productComparison.map((item) => (
            <article key={item.heading}>
              <span>{item.heading}</span>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </SectionReveal>
    </>
  );
}
