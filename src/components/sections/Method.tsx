import { METHOD_SECTION } from "../../data/content";
import { MethodBento } from "../ui/method-bento";
import { ScrollReveal } from "../ui/ScrollReveal";

export function Method() {
  return (
    <section id="methode" className="section-padding bg-cocoam-cream">
      <div className="container-wide mx-auto max-w-6xl">
        <ScrollReveal>
          <div className="mx-auto max-w-3xl text-center md:text-left">
            <p className="text-xs font-bold uppercase tracking-[0.28em] text-cocoam-red">
              Méthode
            </p>
            <h2 className="mt-4 text-3xl font-bold leading-tight text-cocoam-dark md:text-4xl lg:text-[2.75rem]">
              {METHOD_SECTION.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-cocoam-dark/65 md:text-lg">
              {METHOD_SECTION.description}
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={100}>
          <div className="mt-12 md:mt-16">
            <MethodBento />
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
