import { BenefitsGrid } from "@/components/BenefitsGrid";
import { ContactForm } from "@/components/ContactForm";
import { HeritageStatement } from "@/components/HeritageStatement";
import { HeroExperience } from "@/components/HeroExperience";
import { LaunchFilmSection } from "@/components/LaunchFilmSection";
import { ProcessStory } from "@/components/ProcessStory";
import { ProductShowcase } from "@/components/ProductShowcase";

export default function HomePage() {
  return (
    <>
      <LaunchFilmSection />
      <HeroExperience />
      <ProductShowcase />
      <BenefitsGrid />
      <HeritageStatement />
      <ProcessStory />
      <ContactForm />
    </>
  );
}
