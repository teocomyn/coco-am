import { Link } from "react-router-dom";
import { CTA_LABEL, OPPORTUNITIES } from "@/data/content";
import { Button } from "@/components/ui/Button";
import { OptimizedImage } from "@/components/ui/OptimizedImage";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Section } from "@/components/ui/Section";

export function OpportunitiesSection() {
  return (
    <Section id="opportunites" tone="beige">
      <ScrollReveal>
        <div className="section-intro">
          <p className="section-eyebrow">Le pipe</p>
          <h2 className="stack-sm text-3xl font-bold text-cocoam-dark md:text-4xl lg:text-5xl">
            Prochaines opérations
          </h2>
          <p className="stack-md text-base leading-relaxed text-cocoam-dark/70 md:text-lg">
            Les club-deals que nous structurons, opportunités ouvertes aux co-investisseurs alignés.
          </p>
        </div>
      </ScrollReveal>

      <div className="stack-xl grid gap-6 lg:grid-cols-2">
        {OPPORTUNITIES.map((opp, index) => (
          <ScrollReveal key={opp.name} delay={index * 80}>
            <article className="overflow-hidden rounded-sm bg-cocoam-cream shadow-sm">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <OptimizedImage
                    src={opp.image}
                    alt=""
                    width={800}
                    height={500}
                    className="h-full w-full object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                <span className="absolute left-4 top-4 rounded-sm bg-cocoam-red px-3 py-1 text-xs font-bold text-cocoam-cream">
                  {opp.badge}
                </span>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-cocoam-dark">{opp.name}</h3>
                <p className="mt-1 text-sm font-medium text-cocoam-dark/60">{opp.city}</p>
                <p className="mt-4 text-sm leading-relaxed text-cocoam-dark/75">{opp.description}</p>
                {opp.partners && (
                  <ul className="mt-4 space-y-1 border-t border-cocoam-beige pt-4 text-xs text-cocoam-dark/65">
                    {opp.partners.map((partner) => (
                      <li key={partner}>· {partner}</li>
                    ))}
                  </ul>
                )}
                {opp.href && (
                  <Link
                    to={opp.href}
                    className="mt-5 inline-flex text-sm font-bold text-cocoam-red underline-offset-2 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cocoam-red"
                  >
                    Découvrir le projet →
                  </Link>
                )}
              </div>
            </article>
          </ScrollReveal>
        ))}
      </div>

      <ScrollReveal delay={120}>
        <div className="stack-lg flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-xl text-base text-cocoam-dark/70">
            Vous souhaitez co-investir sur une prochaine opération ?
          </p>
          <Button href="/contact" className="w-full shrink-0 sm:w-auto">
            {CTA_LABEL}
          </Button>
        </div>
      </ScrollReveal>
    </Section>
  );
}

export default OpportunitiesSection;
