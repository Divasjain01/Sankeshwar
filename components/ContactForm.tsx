import { contactDetails } from "@/data/siteContent";
import { MagneticButton } from "./MagneticButton";
import { SectionReveal } from "./SectionReveal";

export function ContactForm() {
  return (
    <SectionReveal className="contact-panel">
      <div>
        <span className="eyebrow">Contact & Inquiry</span>
        <h2>Bring Sankeshwar into your retail, distribution, or household story.</h2>
        <p>
          Thoughtful product conversations, distribution enquiries, and brand partnerships
          start here.
        </p>
        <div className="contact-meta">
          <span>{contactDetails.address}</span>
          <span>{contactDetails.phone}</span>
          <span>{contactDetails.email}</span>
          <span>{contactDetails.instagram}</span>
        </div>
        <div className="contact-inline-actions">
          <MagneticButton href="https://wa.me/919876543210" target="_blank">
            {contactDetails.whatsappLabel}
          </MagneticButton>
        </div>
      </div>
      <form className="contact-form">
        <input type="text" placeholder="Name" aria-label="Name" />
        <input type="email" placeholder="Email" aria-label="Email" />
        <input type="tel" placeholder="Phone" aria-label="Phone" />
        <input type="text" placeholder="Product Interest" aria-label="Product Interest" />
        <textarea placeholder="Message" aria-label="Message" />
        <button type="button" className="submit-button">
          Send Inquiry
        </button>
      </form>
    </SectionReveal>
  );
}
