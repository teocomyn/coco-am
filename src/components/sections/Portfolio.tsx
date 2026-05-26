import { Suspense, lazy } from "react";
import { Link } from "react-router-dom";
import {
  COCOAM_ASSETS_SECTION,
  GLOBE_MARKERS,
  PARTNERS,
  PORTFOLIO_SHOWCASE,
} from "../../data/content";
import { PortfolioCardsSlider } from "../ui/portfolio-cards-slider";
import { PortfolioShowcase } from "../ui/portfolio-showcase";
import { ScrollReveal } from "../ui/ScrollReveal";
import { Section } from "../ui/Section";

const GlobeLabels = lazy(() =>
  import("../ui/cobe-globe-labels").then((m) => ({ default: m.GlobeLabels })),
);

const LEGEND = [
  { color: "#A31920", label: "Portefeuille & track record" },
  { color: "#1A1A1A", label: "Pipe · prochaines opérations" },
  { color: "#8a151b", label: "Partenaires" },
] as const;

const PORTFOLIO_ITEMS = PORTFOLIO_SHOWCASE.filter((item) => item.category === "portefeuille");
const PIPE_ITEMS = PORTFOLIO_SHOWCASE.filter((item) => item.category === "pipe");

function GlobeFallback() {
  return (
    <div
      className="mx-auto aspect-square w-full max-w-[21rem] animate-pulse rounded-full bg-cocoam-beige/40"
      aria-hidden="true"
    />
  );
}

export function Portfolio() {
  return (
    <Section id="portefeuille" tone="cream">
      <ScrollReveal>
        <div className="stack-xl mx-auto w-full max-w-5xl xl:max-w-6xl">
          <p className="text-base leading-relaxed text-cocoam-dark/65 md:text-lg">
            Nos investissements en France, de Versailles à la Côte d'Azur, avec un pipe actif sur
            l'Atlantique et les Alpes.
          </p>
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-12 xl:gap-16">
            <div className="mx-auto flex w-full max-w-sm flex-col items-center text-center lg:max-w-none">
              <Suspense fallback={<GlobeFallback />}>
                <GlobeLabels
                  markers={GLOBE_MARKERS}
                  className="mx-auto w-full max-w-[17.5rem] sm:max-w-[19rem] lg:max-w-[21rem]"
                />
              </Suspense>
              <p className="mt-4 text-xs text-cocoam-dark/45">Faites pivoter le globe</p>
              <ul className="mt-5 flex flex-wrap justify-center gap-x-5 gap-y-2">
                {LEGEND.map((item) => (
                  <li key={item.label} className="flex items-center gap-2 text-xs text-cocoam-dark/65">
                    <span
                      className="h-2.5 w-2.5 shrink-0 rounded-sm"
                      style={{ backgroundColor: item.color }}
                    />
                    {item.label}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mx-auto grid w-full max-w-md gap-3 sm:max-w-lg sm:grid-cols-2 lg:mx-0 lg:max-w-none">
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
                      className="flex h-full flex-col rounded-sm border border-cocoam-beige bg-cocoam-beige/15 px-4 py-3 transition-colors hover:border-cocoam-red/25 hover:bg-cocoam-beige/30"
                    >
                      {inner}
                    </Link>
                  );
                }

                return (
                  <div
                    key={marker.id}
                    className="flex h-full flex-col rounded-sm border border-cocoam-beige bg-cocoam-beige/15 px-4 py-3"
                  >
                    {inner}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </ScrollReveal>

      <ScrollReveal delay={120}>
        <div className="stack-xl border-t border-cocoam-beige pt-10 md:pt-12">
          <div className="section-intro">
            <p className="section-eyebrow">{COCOAM_ASSETS_SECTION.eyebrow}</p>
            <h2 className="stack-sm text-3xl font-bold leading-tight text-cocoam-dark md:text-4xl lg:text-5xl">
              {COCOAM_ASSETS_SECTION.title}
            </h2>
            <p className="stack-md text-base leading-relaxed text-cocoam-dark/65 md:text-lg">
              {COCOAM_ASSETS_SECTION.description}
            </p>
          </div>

          <div className="flex items-end justify-between gap-4">
            <span className="text-[10px] font-semibold tabular-nums text-cocoam-red">
              {String(PORTFOLIO_ITEMS.length).padStart(2, "0")} actif
              {PORTFOLIO_ITEMS.length > 1 ? "s" : ""}
            </span>
          </div>

          <PortfolioCardsSlider items={PORTFOLIO_ITEMS} />
        </div>
      </ScrollReveal>

      <ScrollReveal delay={160}>
        <div className="stack-lg">
          <PortfolioShowcase title="Le pipe" items={PIPE_ITEMS} />
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <div className="stack-xl border-t border-cocoam-beige pt-10 md:pt-12">
          <h3 className="text-lg font-bold text-cocoam-dark">Ils nous ont déjà fait confiance</h3>
          <div className="mt-6 flex flex-wrap gap-4 md:mt-8 md:gap-6">
            {PARTNERS.map((partner) => (
              <div
                key={partner.name}
                className="flex items-center gap-3 rounded-sm border border-cocoam-beige bg-cocoam-beige/15 px-5 py-4 md:px-6"
              >
                {"logo" in partner && partner.logo ? (
                  <img
                    src={partner.logo}
                    alt=""
                    width={40}
                    height={40}
                    className="h-10 w-10 shrink-0 rounded-full object-cover"
                  />
                ) : (
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-cocoam-beige text-xs font-bold text-cocoam-red">
                    CG
                  </div>
                )}
                <div>
                  <p className="font-bold text-cocoam-dark">{partner.name}</p>
                  <p className="text-sm text-cocoam-dark/60">{partner.city}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </ScrollReveal>
    </Section>
  );
}
