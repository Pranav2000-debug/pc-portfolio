import Section from "@/components/shared/Section";
import SectionHeader from "@/components/shared/SectionHeader";
import { contact } from "@/lib/data";
import ContactCta from "./ContactCta";
import ContactForm from "./ContactForm";

export default function Contact() {
  return (
    <Section id="contact" tier="alt">
      <SectionHeader index="05" eyebrow="Contact" title={contact.heading} description={contact.blurb} />
      <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
        <ContactCta email={contact.email} linkedin={contact.linkedin} github={contact.github} />
        <ContactForm />
      </div>
    </Section>
  );
}
