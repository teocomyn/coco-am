import { METHOD_SECTION } from "../../data/content";
import { MethodBento } from "../ui/method-bento";
import { ScrollReveal } from "../ui/ScrollReveal";
import { Section } from "../ui/Section";

export function Method() {
  return (
    <Section id="methode" tone="cream">
      <ScrollReveal>
        <div className="section-intro mx-auto text-center md:mx-0 md:text-left">
          <p className="section-eyebrow">Méthode</p>
          <h2 className="stack-sm text-3xl font-bold leading-tight text-cocoam-dark md:text-4xl lg:text-[2.75rem]">
            {METHOD_SECTION.title}
          </h2>
          <p className="stack-md text-base leading-relaxed text-cocoam-dark/65 md:text-lg">
            {METHOD_SECTION.description}
          </p>
        </div>
      </ScrollReveal>

      <ScrollReveal delay={100}>
        <div className="stack-xl">
          <MethodBento />
        </div>
      </ScrollReveal>
    </Section>
  );
}
