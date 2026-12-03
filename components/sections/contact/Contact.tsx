import Section from "@/components/shared/Section";
import SectionHeader from "@/components/shared/SectionHeader";
import { contact, sections } from "@/lib/data";
import ContactCta from "./ContactCta";
import ContactForm from "./ContactForm";

export default function Contact() {
  return (
    <Section id="contact" tier="base">
      <SectionHeader {...sections.contact} />
      <div className="grid grid-cols-12 gap-x-4">
        <div className="col-span-12 grid gap-6 lg:col-span-10 lg:col-start-3 lg:grid-cols-2 lg:gap-8">
          <ContactCta emailLabel={contact.emailLabel} email={contact.email} linkedin={contact.linkedin} github={contact.github} />
          <ContactForm />
        </div>
      </div>
    </Section>
  );
}
