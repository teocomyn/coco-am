import { Link } from "react-router-dom";
import {
  GLOBE_MARKERS,
  PARTNERS,
  PORTFOLIO_SHOWCASE,
} from "../../data/content";
import { GlobeLabels } from "../ui/cobe-globe-labels";
import { PortfolioShowcase } from "../ui/portfolio-showcase";
import { ScrollReveal } from "../ui/ScrollReveal";

const LEGEND = [
  { color: "#A31920", label: "Portefeuille & track record" },
  { color: "#1A1A1A", label: "Pipe — prochaines opérations" },
  { color: "#8a151b", label: "Partenaires" },
] as const;

const PORTFOLIO_ITEMS = PORTFOLIO_SHOWCASE.filter((item) => item.category === "portefeuille");
const PIPE_ITEMS = PORTFOLIO_SHOWCASE.filter((item) => item.category === "pipe");

export function Portfolio() {
  return (
    <section id="portefeuille" className="section-padding bg-cocoam-cream">
      <div className="container-wide mx-auto max-w-6xl">
        <ScrollReveal>
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.28em] text-cocoam-red">
              Portefeuille
            </p>
            <h2 className="mt-4 text-3xl font-bold leading-tight text-cocoam-dark md:text-4xl lg:text-5xl">
              Un portefeuille hôtelier stratégique et performant
            </h2>
            <p className="mt-5 text-base leading-relaxed text-cocoam-dark/65 md:text-lg">
              Nos investissements en France — de Versailles à la Côte d'Azur, avec un pipe actif
              sur l'Atlantique et les Alpes.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={80}>
          <div className="mt-14 grid items-start gap-12 lg:mt-16 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
            <div className="mx-auto w-full max-w-sm lg:sticky lg:top-28 lg:max-w-none">
              <GlobeLabels markers={GLOBE_MARKERS} className="mx-auto max-w-xs lg:max-w-none" />
              <p className="mt-4 text-center text-xs text-cocoam-dark/45 lg:text-left">
                Faites pivoter le globe
              </p>
              <ul className="mt-6 flex flex-wrap justify-center gap-x-5 gap-y-2 lg:justify-start">
                {LEGEND.map((item) => (
                  <li
                    key={item.label}
                    className="flex items-center gap-2 text-xs text-cocoam-dark/65"
                  >
                    <span
                      className="h-2.5 w-2.5 shrink-0 rounded-sm"
                      style={{ backgroundColor: item.color }}
                    />
                    {item.label}
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {GLOBE_MARKERS.map((marker) => {
                const inner = (
                  <>
                    <p className="text-sm font-bold text-cocoam-dark">{marker.text}</p>
                    <p className="mt-0.5 text-xs capitalize text-cocoam-dark/50">{marker.type}</p>
                    {marker.href && (
                      <p className="mt-2 text-xs font-semibold text-cocoam-red">Voir le projet →</p>
                    )}
                  </>
                );

                if (marker.href) {
                  return (
                    <Link
                      key={marker.id}
                      to={marker.href}
                      className="rounded-sm border border-cocoam-beige bg-cocoam-beige/15 px-4 py-3 transition-colors hover:border-cocoam-red/25 hover:bg-cocoam-beige/30"
                    >
                      {inner}
                    </Link>
                  );
                }

                return (
                  <div
                    key={marker.id}
                    className="rounded-sm border border-cocoam-beige bg-cocoam-beige/15 px-4 py-3"
                  >
                    {inner}
                  </div>
                );
              })}
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={120}>
          <div className="mt-14 md:mt-16">
            <PortfolioShowcase title="Track record & portefeuille" items={PORTFOLIO_ITEMS} />
          </div>
        </ScrollReveal>

        <ScrollReveal delay={160}>
          <div className="mt-10 md:mt-12">
            <PortfolioShowcase title="Le pipe" items={PIPE_ITEMS} />
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <div className="mt-24 border-t border-cocoam-beige pt-12 md:mt-28">
            <h3 className="text-lg font-bold text-cocoam-dark">
              Ils nous ont déjà fait confiance
            </h3>
            <div className="mt-8 flex flex-wrap gap-6">
              {PARTNERS.map((partner) => (
                <div
                  key={partner.name}
                  className="flex items-center gap-3 rounded-sm border border-cocoam-beige bg-cocoam-beige/15 px-6 py-4"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-cocoam-beige text-xs font-bold text-cocoam-red">
                    CG
                  </div>
                  <div>
                    <p className="font-bold text-cocoam-dark">{partner.name}</p>
                    <p className="text-sm text-cocoam-dark/60">{partner.city}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
