import { galleryItems } from "@/data/gallery";
import Image from "next/image";
import { SectionReveal } from "./SectionReveal";

export function GalleryGrid() {
  return (
    <SectionReveal className="content-section gallery-section">
      <div className="section-heading">
        <span className="eyebrow">Brand Posters</span>
        <h2>A campaign wall built from launch visuals, product confidence, and premium restraint.</h2>
      </div>
      <div className="gallery-grid gallery-grid--masonry">
        {galleryItems.map((item) =>
          item.type === "image" ? (
            <figure key={item.src} className="gallery-card gallery-card--image">
              <Image src={item.src} alt={item.alt} width={1080} height={1080} />
              <figcaption>{item.caption}</figcaption>
            </figure>
          ) : (
            <article key={item.title} className="gallery-card gallery-card--text">
              <span>{item.title}</span>
              <p>{item.description}</p>
            </article>
          )
        )}
      </div>
    </SectionReveal>
  );
}
