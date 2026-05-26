import { Link } from "react-router-dom";
import {
  formatDealPerformance,
  TESTIMONIALS,
  TRACK_RECORD_DEALS,
  TRACK_RECORD_STATS,
} from "@/data/content";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Section } from "@/components/ui/Section";

export function TrackRecordSection() {
  return (
    <Section id="track-record" tone="cream">
      <ScrollReveal>
        <div className="section-intro">
          <p className="section-eyebrow">Track record</p>
          <h2 className="stack-sm text-3xl font-bold leading-tight text-cocoam-dark md:text-4xl lg:text-5xl">
            Bâti sur le terrain
          </h2>
          <p className="stack-md text-base leading-relaxed text-cocoam-dark/70 md:text-lg">
            François Comyn a créé la ligne métier de l'hôtellerie au sein de Rhétorès Finance (3 Md€
            d'encours), en tant qu'associé. Il y a structuré 4 club-deals, actionnaire via Cocobiches.
          </p>
        </div>
      </ScrollReveal>

      <ScrollReveal delay={80}>
        <div className="stack-xl grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TRACK_RECORD_STATS.map((stat) => (
            <div
              key={stat.label}
              className="rounded-sm border border-cocoam-beige bg-cocoam-beige/20 px-5 py-6"
            >
              <p className="text-2xl font-bold text-cocoam-red md:text-3xl">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} placeholder={stat.placeholder} />
              </p>
              <p className="mt-2 text-sm text-cocoam-dark/65">{stat.label}</p>
            </div>
          ))}
        </div>
      </ScrollReveal>

      <ScrollReveal delay={120}>
        <div className="stack-lg grid gap-4 md:grid-cols-2">
          {TRACK_RECORD_DEALS.map((deal) => {
            const inner = (
              <>
                <h3 className="font-semibold text-cocoam-dark">{deal.name}</h3>
                <p className="mt-1 text-sm text-cocoam-dark/60">{deal.city}</p>
                <p className="mt-3 text-xs text-cocoam-dark/50">{formatDealPerformance(deal.performance)}</p>
                {deal.href && (
                  <span className="mt-4 inline-flex text-sm font-bold text-cocoam-red">Voir le projet →</span>
                )}
              </>
            );

            const className =
              "block rounded-sm border border-cocoam-beige bg-cocoam-cream/80 p-5 transition-all hover:border-cocoam-red/30 hover:shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cocoam-red";

            return (
              <Link key={deal.name} to={deal.href ?? "/#portefeuille"} className={className}>
                {inner}
              </Link>
            );
          })}
        </div>
      </ScrollReveal>

      <ScrollReveal delay={160}>
        <div className="stack-xl grid gap-6 md:grid-cols-2">
          {TESTIMONIALS.map((item) => (
            <blockquote
              key={item.author}
              className="rounded-sm border border-cocoam-beige bg-cocoam-beige/15 p-6 md:p-8"
            >
              <p className="text-base leading-relaxed text-cocoam-dark/80">&ldquo;{item.quote}&rdquo;</p>
              <footer className="mt-4 text-sm">
                <cite className="not-italic font-bold text-cocoam-dark">{item.author}</cite>
                <p className="text-cocoam-dark/50">{item.role}</p>
              </footer>
            </blockquote>
          ))}
        </div>
      </ScrollReveal>
    </Section>
  );
}

export default TrackRecordSection;
