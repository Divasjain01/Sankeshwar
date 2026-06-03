import { brandAssets } from "@/data/siteContent";
import { SectionReveal } from "./SectionReveal";

export function LaunchFilmSection() {
  return (
    <SectionReveal className="film-section">
      <div className="film-copy">
        <span className="eyebrow">Launch Film</span>
        <h2>The wait is over. Tradition, poured anew.</h2>
        <p>
          A visual story of rituals, quiet wisdom, and the return to what feels honest.
        </p>
      </div>
      <div className="film-frame">
        <video
          className="film-video"
          src={brandAssets.launchFilm}
          poster={brandAssets.purity1L}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
        />
      </div>
    </SectionReveal>
  );
}
