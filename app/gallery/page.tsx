import type { Metadata } from "next";
import { GalleryGrid } from "@/components/GalleryGrid";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Gallery | Sankeshwar Foods",
  description:
    "Explore the Sankeshwar gallery inspired by premium shelf presence, campaign visuals, and ingredient-led art direction."
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="Campaign posters, product moments, and brand texture."
        description="A gallery page built around the newer Sankeshwar creatives, with a more editorial poster-wall feel."
      />
      <GalleryGrid />
    </>
  );
}
