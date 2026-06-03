import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Contact Sankeshwar Foods | Product and Distribution Enquiries",
  description:
    "Contact Sankeshwar Foods for product, retail, distribution, and partnership enquiries about filtered groundnut oil."
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="An elegant inquiry space for buyers, partners, and households."
        description="The structure is ready for address, phone, WhatsApp, Instagram, and product interest capture."
      />
      <ContactForm />
    </>
  );
}
