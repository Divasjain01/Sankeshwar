import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { ProductShowcase } from "@/components/ProductShowcase";
import { SectionReveal } from "@/components/SectionReveal";
import { productComparison } from "@/data/products";

export const metadata: Metadata = {
  title: "Sankeshwar Products | 1L Bottle and 5L Tin Groundnut Oil",
  description:
    "Explore Sankeshwar groundnut oil in its two available premium formats: the 1L bottle and 5L tin."
};

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="Product Formats"
        title="Two product formats, presented like a premium launch system."
        description="Only the 1L filtered groundnut oil bottle and 5L filtered groundnut oil tin are featured - both designed with a sharper, more visual brand language."
      />
      <ProductShowcase />
      <SectionReveal className="content-section content-section--light">
        <div className="section-heading">
          <span className="eyebrow">Usage Notes</span>
          <h2>Clear format roles with no unnecessary clutter.</h2>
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
