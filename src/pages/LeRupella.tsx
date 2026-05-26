import { useEffect } from "react";
import { Link } from "react-router-dom";
import { CTA_LABEL, LE_RUPELLA_PROJECT } from "@/data/content";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { HalideTopoHero } from "@/components/ui/halide-topo-hero";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { usePageMeta } from "@/hooks/usePageMeta";

const project = LE_RUPELLA_PROJECT;

export function LeRupella() {
  usePageMeta();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="relative bg-cocoam-cream">
      <div className="pointer-events-none absolute inset-x-0 top-[calc(var(--spacing-header)+env(safe-area-inset-top))] z-20 section-padding-x">
        <div className="container-wide pointer-events-auto">
          <Breadcrumbs
            variant="dark"
            items={[
              { label: "Accueil", href: "/" },
              { label: "Opportunités", href: "/#opportunites" },
              { label: "Le Rupella" },
            ]}
          />
        </div>
      </div>

      <HalideTopoHero
        eyebrow="COCOAM · PIPE · LA ROCHELLE"
        title="LE"
        titleLine2="RUPELLA"
        badge={project.badge}
        tagline={project.tagline}
        archive="[ ARCHIVE 2026 · ATLANTIQUE ]"
        meta={[
          { label: "LATITUDE", value: "46.1591° N" },
          { label: "LONGITUDE", value: "1.1520° W" },
          { label: "STATUT", value: "RÉNOVATION 3★" },
        ]}
        layers={project.images.layers}
        cta={{ label: CTA_LABEL, href: "/contact" }}
      />

      <section className="section section-cream border-b border-cocoam-beige/60">
        <div className="section-inner container-wide mx-auto max-w-5xl">
          <ScrollReveal>
            <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.28em] text-cocoam-red">
                  {project.status}
                </p>
                <h2 className="mt-4 text-3xl font-bold text-cocoam-dark md:text-4xl">
                  {project.subtitle}
                </h2>
                <p className="mt-6 text-lg leading-relaxed text-cocoam-dark/75 md:text-xl">
                  {project.intro}
                </p>
                <p className="mt-4 text-sm text-cocoam-dark/50">{project.venue}</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {project.highlights.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-sm border border-cocoam-beige bg-cocoam-beige/20 px-4 py-5"
                  >
                    <p className="text-xs font-bold uppercase tracking-wider text-cocoam-dark/45">
                      {item.label}
                    </p>
                    <p className="mt-2 text-lg font-bold text-cocoam-dark md:text-xl">
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="section section-beige">
        <div className="section-inner container-wide mx-auto max-w-6xl">
          <ScrollReveal>
            <h2 className="text-3xl font-bold text-cocoam-dark md:text-4xl">Le projet</h2>
            <p className="mt-4 max-w-2xl text-cocoam-dark/65">
              Un actif à réinventer entièrement, de l'enveloppe immobilière à l'expérience
              hôtelière, en passant par la restauration et le bar à huîtres.
            </p>
          </ScrollReveal>

          <div className="mt-10 grid gap-5 md:mt-14 md:grid-cols-3 md:gap-6">
            {project.images.gallery.map((image, index) => (
              <ScrollReveal key={image.src} delay={index * 80}>
                <figure className="group overflow-hidden rounded-sm border border-cocoam-beige/70 bg-cocoam-cream shadow-sm">
                  <div className="aspect-[16/10] overflow-hidden">
                    <img
                      src={image.src}
                      alt={image.alt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                </figure>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-cream">
        <div className="section-inner container-wide mx-auto max-w-5xl">
          <ScrollReveal>
            <h2 className="text-3xl font-bold text-cocoam-dark md:text-4xl">Le concept</h2>
          </ScrollReveal>

          <div className="mt-10 space-y-0 md:mt-14">
            {project.pillars.map((pillar, index) => (
              <ScrollReveal key={pillar.title} delay={index * 90}>
                <article className="border-t border-cocoam-beige py-8 md:py-10">
                  <div className="grid gap-4 md:grid-cols-[12rem_1fr] md:gap-10">
                    <p className="text-sm font-bold uppercase tracking-[0.22em] text-cocoam-red">
                      0{index + 1}
                    </p>
                    <div>
                      <h3 className="text-xl font-bold text-cocoam-dark md:text-2xl">
                        {pillar.title}
                      </h3>
                      <p className="mt-3 max-w-3xl leading-relaxed text-cocoam-dark/70">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-beige border-y border-cocoam-beige/60">
        <div className="section-inner container-wide mx-auto max-w-5xl">
          <ScrollReveal>
            <h2 className="text-2xl font-bold text-cocoam-dark md:text-3xl">Programme de l'opération</h2>
            <ul className="mt-8 space-y-4">
              {project.program.map((step) => (
                <li
                  key={step}
                  className="border-l-2 border-cocoam-red pl-4 text-base text-cocoam-dark/75 md:text-lg"
                >
                  {step}
                </li>
              ))}
            </ul>
          </ScrollReveal>
        </div>
      </section>

      <section className="section section-cream">
        <div className="section-inner container-wide mx-auto max-w-5xl">
          <ScrollReveal>
            <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
              <div>
                <h2 className="text-3xl font-bold text-cocoam-dark md:text-4xl">Localisation</h2>
                <p className="mt-4 leading-relaxed text-cocoam-dark/70">
                  {project.location.region}
                  <br />
                  {project.location.address}
                </p>
                <p className="mt-4 text-sm text-cocoam-dark/55">
                  Au cœur de La Rochelle, à proximité du Vieux-Port et des flux touristiques,
                  affaires et événementiels de la côte atlantique.
                </p>
                <Button href={project.location.mapsUrl} variant="outline" className="mt-8">
                  Voir sur Google Maps
                </Button>
              </div>

              <a
                href={project.location.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group block overflow-hidden rounded-sm border border-cocoam-beige shadow-sm"
              >
                <img
                  src={project.images.hero}
                  alt="Le Rupella · La Rochelle"
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="section section-red">
        <div className="section-inner container-wide mx-auto max-w-4xl text-center">
          <ScrollReveal>
            <h2 className="text-3xl font-bold md:text-4xl">Co-investir sur Le Rupella</h2>
            <p className="mx-auto mt-5 max-w-2xl text-cocoam-cream/85">
              Vous souhaitez en savoir plus sur le club-deal Le Rupella à La Rochelle ? L'équipe
              COCOAM est à votre disposition.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button href="/contact" variant="cream">
                {CTA_LABEL}
              </Button>
              <Link
                to="/#opportunites"
                className="text-sm font-medium text-cocoam-cream/80 underline-offset-4 hover:text-cocoam-cream hover:underline"
              >
                Retour aux opportunités
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
}

export default LeRupella;
