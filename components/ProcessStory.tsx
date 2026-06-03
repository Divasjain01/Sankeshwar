import { processSteps } from "@/data/siteContent";
import { SectionReveal } from "./SectionReveal";

export function ProcessStory() {
  return (
    <SectionReveal className="content-section">
      <div className="section-heading">
        <span className="eyebrow">Ingredient & Process Story</span>
        <h2>From selected groundnuts to golden oil goodness.</h2>
      </div>
      <div className="process-grid">
        {processSteps.map((step) => (
          <article key={step.id} className="process-card">
            <strong>{step.id}</strong>
            <h3>{step.title}</h3>
            <p>{step.description}</p>
          </article>
        ))}
      </div>
    </SectionReveal>
  );
}
