import { useEffect } from "react";
import { Link } from "react-router-dom";
import type { ProjectDetail } from "@/data/content";
import { CTA_LABEL } from "@/data/content";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { OptimizedImage } from "@/components/ui/OptimizedImage";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { usePageMeta } from "@/hooks/usePageMeta";

export function ProjectDetailPage({ project }: { project: ProjectDetail }) {
  usePageMeta({
    title: `${project.name} · COCOAM`,
    description: project.tagline,
    image: project.images.hero,
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [project.slug]);

  const timeline = project.timeline ?? project.program ?? [];

  return (
    <main className="bg-cocoam-cream">
      <section className="relative min-h-[65vh] overflow-hidden md:min-h-[72vh]">
        <OptimizedImage
          src={project.images.hero}
          alt={project.name}
          width={1600}
          height={900}
          priority
          className="absolute inset-0 h-full w-full object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-cocoam-dark/85 via-cocoam-dark/35 to-cocoam-dark/20" />

        <div className="section-padding-x container-wide relative z-10 mx-auto flex min-h-[65vh] max-w-5xl flex-col justify-end pb-12 pt-[calc(var(--spacing-header)+env(safe-area-inset-top)+1rem)] md:min-h-[72vh] md:pb-14">
          <Breadcrumbs
            variant="dark"
            items={[
              { label: "Accueil", href: "/" },
              { label: "Portefeuille", href: "/#portefeuille" },
              { label: project.name },
            ]}
            className="mb-6"
          />

          <span className="mb-4 inline-flex w-max rounded-sm bg-cocoam-red px-3 py-1 text-xs font-bold uppercase tracking-wider text-cocoam-cream">
            {project.badge}
          </span>

          <h1 className="max-w-4xl text-4xl font-bold leading-[1.05] tracking-tight text-cocoam-cream md:text-5xl lg:text-6xl">
            {project.name}
          </h1>
          <p className="mt-3 text-lg font-medium text-cocoam-cream/85 md:text-xl">{project.subtitle}</p>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-cocoam-cream/75 md:text-lg">
            {project.tagline}
          </p>
        </div>
      </section>

      <section className="section section-cream border-b border-cocoam-beige/60">
        <div className="section-inner container-wide mx-auto max-w-5xl">
          <ScrollReveal>
            <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.28em] text-cocoam-red">
                  {project.status}
                </p>
                <p className="mt-5 text-lg leading-relaxed text-cocoam-dark/75 md:text-xl">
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
                    <p className="mt-2 text-lg font-bold text-cocoam-dark md:text-xl">{item.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {project.images.gallery.length > 0 && (
        <section className="section section-beige">
          <div className="section-inner container-wide mx-auto max-w-6xl">
            <ScrollReveal>
              <h2 className="text-3xl font-bold text-cocoam-dark md:text-4xl">Le projet</h2>
            </ScrollReveal>

            <div className="mt-10 grid gap-5 md:mt-14 md:grid-cols-3 md:gap-6">
              {project.images.gallery.map((image, index) => (
                <ScrollReveal key={image.src} delay={index * 80}>
                  <figure className="group overflow-hidden rounded-sm border border-cocoam-beige/70 bg-cocoam-cream shadow-sm">
                    <div className="aspect-[16/10] overflow-hidden">
                      <OptimizedImage
                        src={image.src}
                        alt={image.alt}
                        width={640}
                        height={400}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                    </div>
                  </figure>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      )}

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
                      <h3 className="text-xl font-bold text-cocoam-dark md:text-2xl">{pillar.title}</h3>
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

      {timeline.length > 0 && (
        <section className="section section-beige border-y border-cocoam-beige/60">
          <div className="section-inner container-wide mx-auto max-w-5xl">
            <ScrollReveal>
              <h2 className="text-2xl font-bold text-cocoam-dark md:text-3xl">
                Chronologie de l'opération
              </h2>
              <ul className="mt-8 space-y-4">
                {timeline.map((step) => (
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
      )}

      {project.partners && project.partners.length > 0 && (
        <section className="section section-cream border-b border-cocoam-beige/60">
          <div className="section-inner container-wide mx-auto max-w-5xl">
            <ScrollReveal>
              <h2 className="text-2xl font-bold text-cocoam-dark md:text-3xl">Partenaires</h2>
              <ul className="mt-8 space-y-4">
                {project.partners.map((partner) => (
                  <li
                    key={partner}
                    className="border-l-2 border-cocoam-red pl-4 text-base text-cocoam-dark/75 md:text-lg"
                  >
                    {partner}
                  </li>
                ))}
              </ul>
            </ScrollReveal>
          </div>
        </section>
      )}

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
                {project.location.lake && (
                  <p className="mt-2 text-sm text-cocoam-dark/55">{project.location.lake}</p>
                )}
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
                <OptimizedImage
                  src={project.images.map ?? project.images.hero}
                  alt={project.name}
                  width={800}
                  height={500}
                  className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="section section-red">
        <div className="section-inner container-wide mx-auto max-w-4xl text-center">
          <ScrollReveal>
            <h2 className="text-3xl font-bold md:text-4xl">Co-investir sur {project.name}</h2>
            <p className="mx-auto mt-5 max-w-2xl text-cocoam-cream/85">
              Vous souhaitez en savoir plus sur cette opération ? L'équipe COCOAM est à votre disposition.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button href="/contact" variant="cream">
                {CTA_LABEL}
              </Button>
              <Link
                to="/#portefeuille"
                className="text-sm font-medium text-cocoam-cream/80 underline-offset-4 hover:text-cocoam-cream hover:underline"
              >
                Retour au portefeuille
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
}

export default ProjectDetailPage;
