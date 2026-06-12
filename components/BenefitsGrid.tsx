import Image from "next/image";
import { benefits, brandAssets } from "@/data/siteContent";
import { SectionReveal } from "./SectionReveal";

export function BenefitsGrid() {
  return (
    <SectionReveal className="benefits-orbit">
      <div className="section-heading section-heading--center">
        <span className="eyebrow">One Oil, Many Benefits</span>
        <h2>The healthier choice backed by tradition.</h2>
      </div>
      <div className="benefits-orbit__stage">
        <Image
          src={brandAssets.benefits5L}
          alt="Sankeshwar 5L benefits creative"
          width={1080}
          height={1350}
          className="benefits-orbit__image"
          sizes="(max-width: 860px) 100vw, 36vw"
        />
        {benefits.map((benefit, index) => (
          <div key={benefit} className={`benefit-orbit-chip benefit-orbit-chip--${index + 1}`}>
            {benefit}
          </div>
        ))}
      </div>
    </SectionReveal>
  );
}
