import Image from "next/image";
import { brandAssets, heritageStatement } from "@/data/siteContent";
import { SectionReveal } from "./SectionReveal";

export function HeritageStatement() {
  return (
    <SectionReveal className="heritage-statement">
      <Image
        src={brandAssets.logoMark}
        alt="Sankeshwar logo mark watermark"
        width={160}
        height={160}
        className="heritage-watermark"
      />
      <div className="heritage-statement__copy">
        <span className="eyebrow">Heritage Statement</span>
        <h2>{heritageStatement.title}</h2>
        <p>{heritageStatement.body}</p>
      </div>
      <div className="heritage-statement__quotes">
        {heritageStatement.quotes.map((quote) => (
          <span key={quote}>{quote}</span>
        ))}
      </div>
    </SectionReveal>
  );
}
