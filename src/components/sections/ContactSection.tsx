import { Link } from "react-router-dom";
import { COMPLIANCE_DISCLAIMER } from "@/data/content";
import { ContactForm } from "@/components/ui/contact-form";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Section } from "@/components/ui/Section";

export function ContactSection() {
  return (
    <Section id="contact" tone="red">
      <ScrollReveal>
        <div className="section-intro max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-cocoam-cream/70">Contact</p>
          <h2 className="stack-sm text-3xl font-bold md:text-4xl lg:text-5xl">
            Construisons la prochaine opération
          </h2>
          <p className="stack-md text-base leading-relaxed text-cocoam-cream/85 md:text-lg">
            Investisseur, family office ou apporteur d'affaires, parlons de votre prochain projet hôtelier.
          </p>
        </div>
      </ScrollReveal>

      <ScrollReveal delay={100}>
        <ContactForm theme="dark" idPrefix="home-" className="stack-xl max-w-xl" layout="grid" />
      </ScrollReveal>

      <Link
        to="/contact"
        className="stack-md inline-flex text-sm font-medium text-cocoam-cream/75 underline-offset-4 hover:text-cocoam-cream hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cocoam-cream"
      >
        Page contact complète →
      </Link>

      <p className="stack-lg max-w-xl text-xs leading-relaxed text-cocoam-cream/50">{COMPLIANCE_DISCLAIMER}</p>
    </Section>
  );
}

export default ContactSection;
