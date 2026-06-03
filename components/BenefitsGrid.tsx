import { benefits } from "@/data/siteContent";
import Image from "next/image";
import { SectionReveal } from "./SectionReveal";

export function BenefitsGrid() {
  return (
    <SectionReveal className="poster-section">
      <div className="poster-copy">
        <span className="eyebrow">One Oil, Many Benefits</span>
        <h2>Natural goodness presented with clarity and restraint.</h2>
        <div className="benefit-grid">
          {benefits.map((benefit) => (
            <div key={benefit} className="benefit-chip">
              {benefit}
            </div>
          ))}
        </div>
      </div>
      <div className="poster-visual">
        <Image
          src="/assets/sankeshwar-poster.png"
          alt="Sankeshwar promotional creative"
          width={675}
          height={452}
        />
      </div>
    </SectionReveal>
  );
}
