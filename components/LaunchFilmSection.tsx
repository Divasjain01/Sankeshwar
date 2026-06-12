import { MagneticButton } from "./MagneticButton";
import { brandAssets } from "@/data/siteContent";

export function LaunchFilmSection() {
  return (
    <section className="launch-hero">
      <div className="launch-hero__media" />
      <div className="launch-hero__overlay" />
      <div className="launch-hero__content">
        <div className="launch-hero__copy">
          <span className="eyebrow">Launch Film</span>
          <h1>The wait is over. Tradition, poured anew.</h1>
          <p>
            A visual story of rituals, quiet wisdom, and the return to what feels honest.
          </p>
          <div className="launch-hero__actions">
            <MagneticButton href="/products">Explore Products</MagneticButton>
            <MagneticButton href="/contact" variant="secondary">
              Enquire Now
            </MagneticButton>
          </div>
        </div>
        <div className="launch-hero__visual">
          <div className="launch-hero__frame">
            <video
              className="launch-hero__video"
              src={brandAssets.launchFilm}
              poster={brandAssets.purity1L}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
            />
          </div>
        </div>
      </div>
      <div className="launch-hero__fade" />
    </section>
  );
}
