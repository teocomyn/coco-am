import { Link } from "react-router-dom";
import {
  COMPLIANCE_DISCLAIMER,
  formatDealPerformance,
  OPPORTUNITIES,
  TRACK_RECORD_DEALS,
  TRACK_RECORD_STATS,
} from "@/data/content";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { ContactForm } from "@/components/ui/contact-form";
import FlowArt, {
  FlowDivider,
  FlowEyebrow,
  FlowSection,
  FlowTitle,
} from "@/components/ui/story-scroll";
import { CocoamSymbol } from "@/components/ui/Logo";

const OPPORTUNITY_IMAGES = OPPORTUNITIES.map((opp) => opp.image);

export function StoryFinale() {
  return (
    <FlowArt aria-label="Track record, opportunités et contact">
      {/* ── Track record ── */}
      <FlowSection
        id="track-record"
        aria-label="Track record"
        className="bg-cocoam-cream text-cocoam-dark"
      >
        <FlowEyebrow>04 — Track record</FlowEyebrow>
        <FlowDivider className="border-cocoam-dark" />

        <div>
          <FlowTitle>
            Bâti
            <br />
            sur le
            <br />
            terrain
          </FlowTitle>
        </div>

        <FlowDivider className="border-cocoam-dark" />

        <p className="max-w-[50ch] text-[clamp(1rem,2vw,1.35rem)] leading-relaxed text-cocoam-dark/80">
          François Comyn a créé la ligne métier de l'hôtellerie au sein de Rhétorès Finance
          (3 Md€ d'encours), en tant qu'associé. Il y a structuré 4 club-deals, actionnaire via
          Cocobiches.
        </p>

        <FlowDivider className="border-cocoam-dark" />

        <div className="grid gap-4 sm:grid-cols-2">
          {TRACK_RECORD_DEALS.map((deal) => (
            <article
              key={deal.name}
              className="rounded-sm border border-cocoam-beige bg-cocoam-beige/30 p-5 transition-colors hover:border-cocoam-red/30"
            >
              <h3 className="font-bold text-cocoam-dark">{deal.name}</h3>
              <p className="mt-1 text-sm text-cocoam-dark/60">{deal.city}</p>
              <p className="mt-3 text-xs italic text-cocoam-dark/45">
                {formatDealPerformance(deal.performance)}
              </p>
            </article>
          ))}
        </div>

        <FlowDivider className="border-cocoam-dark" />

        <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
          {TRACK_RECORD_STATS.map((stat) => (
            <div key={stat.label}>
              <p className="text-2xl font-bold text-cocoam-red md:text-3xl">
                <AnimatedCounter
                  value={stat.value}
                  suffix={stat.suffix}
                  placeholder={stat.placeholder}
                />
              </p>
              <p className="mt-1 text-xs text-cocoam-dark/65 md:text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </FlowSection>

      {/* ── Opportunités ── */}
      <FlowSection
        id="opportunites"
        aria-label="Opportunités"
        className="bg-cocoam-beige text-cocoam-dark"
      >
        <FlowEyebrow>05 — Le pipe</FlowEyebrow>
        <FlowDivider className="border-cocoam-dark" />

        <div>
          <FlowTitle>
            Prochaines
            <br />
            opérations
          </FlowTitle>
        </div>

        <FlowDivider className="border-cocoam-dark" />

        <p className="max-w-[50ch] text-[clamp(1rem,2vw,1.35rem)] leading-relaxed text-cocoam-dark/80">
          Les club-deals que nous structurons — opportunités ouvertes aux co-investisseurs alignés.
        </p>

        <FlowDivider className="border-cocoam-dark" />

        <div className="grid gap-6 lg:grid-cols-2">
          {OPPORTUNITIES.map((opp, index) => (
            <article
              key={opp.name}
              className="overflow-hidden rounded-sm bg-cocoam-cream shadow-sm"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src={OPPORTUNITY_IMAGES[index]}
                  alt=""
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
                <span className="absolute left-4 top-4 rounded-sm bg-cocoam-red px-3 py-1 text-xs font-bold text-cocoam-cream">
                  {opp.badge}
                </span>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-cocoam-dark">{opp.name}</h3>
                <p className="mt-1 text-sm font-medium text-cocoam-dark/60">{opp.city}</p>
                <p className="mt-4 text-sm leading-relaxed text-cocoam-dark/75">
                  {opp.description}
                </p>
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
                    className="mt-5 inline-flex text-sm font-bold text-cocoam-red underline-offset-2 hover:underline"
                  >
                    Découvrir le projet →
                  </Link>
                )}
              </div>
            </article>
          ))}
        </div>

        <FlowDivider className="border-cocoam-dark" />

        <p className="mt-auto max-w-[50ch] text-[clamp(1rem,2vw,1.25rem)] leading-relaxed text-cocoam-dark/75">
          Vous souhaitez co-investir sur une prochaine opération ?{" "}
          <Link to="/contact" className="font-bold text-cocoam-red underline-offset-2 hover:underline">
            Échangeons.
          </Link>
        </p>
      </FlowSection>

      {/* ── Contact ── */}
      <FlowSection
        id="contact"
        aria-label="Contact"
        className="bg-cocoam-red text-cocoam-cream"
      >
        <div className="pointer-events-none absolute right-[8%] top-[20%] opacity-[0.06]">
          <CocoamSymbol variant="cream" size={160} />
        </div>

        <FlowEyebrow>06 — Contact</FlowEyebrow>
        <FlowDivider className="border-cocoam-cream" />

        <div>
          <FlowTitle>
            Construisons
            <br />
            la prochaine
            <br />
            opération
          </FlowTitle>
        </div>

        <FlowDivider className="border-cocoam-cream" />

        <p className="max-w-[50ch] text-[clamp(1rem,2vw,1.35rem)] leading-relaxed text-cocoam-cream/85">
          Investisseur, family office, ou apporteur d'affaires — parlons de votre prochain projet
          hôtelier.
        </p>

        <FlowDivider className="border-cocoam-cream" />

        <ContactForm theme="dark" idPrefix="home-" className="mt-auto max-w-xl" layout="grid" />

        <Link
          to="/contact"
          className="mt-6 inline-flex text-sm font-medium text-cocoam-cream/75 underline-offset-4 hover:text-cocoam-cream hover:underline"
        >
          Page contact complète →
        </Link>

        <p className="mt-6 max-w-xl text-xs leading-relaxed text-cocoam-cream/50">
          {COMPLIANCE_DISCLAIMER}
        </p>
      </FlowSection>
    </FlowArt>
  );
}
