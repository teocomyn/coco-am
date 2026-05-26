import { OPPORTUNITIES } from "../../data/content";
import { Button } from "../ui/Button";
import { ScrollReveal } from "../ui/ScrollReveal";

function OpportunityImage() {
  return (
    <div className="aspect-[16/10] w-full bg-gradient-to-br from-cocoam-beige via-cocoam-cream to-cocoam-beige/60">
      <div className="flex h-full items-end p-6">
        <span className="rounded-sm bg-cocoam-red px-3 py-1 text-xs font-medium text-cocoam-cream">
          Hôtellerie premium
        </span>
      </div>
    </div>
  );
}

export function Opportunities() {
  return (
    <section id="opportunites" className="section-padding bg-cocoam-beige/30">
      <div className="container-narrow">
        <ScrollReveal>
          <h2 className="text-3xl font-bold text-cocoam-dark md:text-4xl lg:text-5xl">
            Le pipe COCOAM
          </h2>
          <p className="mt-6 max-w-2xl text-lg text-cocoam-dark/75">
            Les prochaines opérations que nous structurons.
          </p>
        </ScrollReveal>

        <div className="mt-16 grid gap-10 lg:grid-cols-2">
          {OPPORTUNITIES.map((opp, i) => (
            <ScrollReveal key={opp.name} delay={i * 100}>
              <article className="group overflow-hidden rounded-sm bg-cocoam-cream transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                <OpportunityImage />
                <div className="p-8">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-2xl font-bold text-cocoam-dark group-hover:text-cocoam-red transition-colors">
                        {opp.name}
                      </h3>
                      <p className="mt-1 font-medium text-cocoam-dark/60">
                        {opp.city}
                      </p>
                    </div>
                    <span className="shrink-0 rounded-sm bg-cocoam-red px-3 py-1 text-xs font-bold text-cocoam-cream">
                      {opp.badge}
                    </span>
                  </div>
                  <p className="mt-6 leading-relaxed text-cocoam-dark/75">
                    {opp.description}
                  </p>
                  {opp.partners && (
                    <div className="mt-6 border-t border-cocoam-beige pt-6">
                      <p className="text-sm font-bold text-cocoam-red">
                        Avec des partenaires stratégiques
                      </p>
                      <ul className="mt-3 space-y-2">
                        {opp.partners.map((partner) => (
                          <li
                            key={partner}
                            className="text-sm text-cocoam-dark/70 before:mr-2 before:text-cocoam-red before:content-['•']"
                          >
                            {partner}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal>
          <div className="mt-16 text-center">
            <p className="mb-6 text-lg text-cocoam-dark/75">
              Vous souhaitez co-investir sur une prochaine opération ? Échangeons.
            </p>
            <Button href="/contact">Échanger avec l'équipe</Button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
