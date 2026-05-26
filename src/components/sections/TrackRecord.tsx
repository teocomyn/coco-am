import { formatDealPerformance, TRACK_RECORD_DEALS, TRACK_RECORD_STATS } from "../../data/content";
import { AnimatedCounter } from "../ui/AnimatedCounter";
import { ScrollReveal } from "../ui/ScrollReveal";

export function TrackRecord() {
  return (
    <section id="track-record" className="section-padding">
      <div className="container-narrow">
        <ScrollReveal>
          <h2 className="text-3xl font-bold text-cocoam-dark md:text-4xl lg:text-5xl">
            Un track record bâti sur le terrain
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={100}>
          <blockquote className="mt-12 rounded-sm bg-cocoam-beige/50 p-8 md:p-12">
            <p className="text-lg leading-relaxed text-cocoam-dark/85 md:text-xl">
              François Comyn a créé la ligne métier de l'hôtellerie au sein du
              cabinet de gestion de patrimoine Rhétorès Finance (3 milliards
              d'euros d'encours sous gestion), en tant qu'associé. Il y a
              structuré 4 club-deals, en étant lui-même actionnaire via sa holding
              Cocobiches.
            </p>
          </blockquote>
        </ScrollReveal>

        <div className="mt-16 grid gap-6 sm:grid-cols-2">
          {TRACK_RECORD_DEALS.map((deal, i) => (
            <ScrollReveal key={deal.name} delay={i * 80}>
              <article className="group rounded-sm border border-cocoam-beige bg-cocoam-cream p-6 transition-all duration-300 hover:border-cocoam-red/30 hover:shadow-md">
                <h3 className="text-lg font-bold text-cocoam-dark group-hover:text-cocoam-red transition-colors">
                  {deal.name}
                </h3>
                <p className="mt-1 text-sm text-cocoam-dark/60">{deal.city}</p>
                <p className="mt-4 text-xs text-cocoam-dark/40 italic">
                  {formatDealPerformance(deal.performance)}
                </p>
              </article>
            </ScrollReveal>
          ))}
        </div>

        <div className="mt-20 grid grid-cols-2 gap-8 md:grid-cols-4">
          {TRACK_RECORD_STATS.map((stat, i) => (
            <ScrollReveal key={stat.label} delay={i * 80}>
              <div className="text-center md:text-left">
                <p className="text-3xl font-bold text-cocoam-red md:text-4xl">
                  <AnimatedCounter
                    value={stat.value}
                    suffix={stat.suffix}
                    placeholder={stat.placeholder}
                  />
                </p>
                <p className="mt-2 text-sm text-cocoam-dark/70">{stat.label}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
