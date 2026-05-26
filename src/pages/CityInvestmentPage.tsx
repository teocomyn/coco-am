import { Link, Navigate, useParams } from "react-router-dom";
import { CTA_LABEL } from "@/data/content";
import { CITY_PAGES_BY_SLUG } from "@/data/city-pages";
import { OptimizedImage } from "@/components/ui/OptimizedImage";
import { Button } from "@/components/ui/Button";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Section } from "@/components/ui/Section";
import { usePageMeta } from "@/hooks/usePageMeta";

export function CityInvestmentPage() {
  const { slug } = useParams<{ slug: string }>();
  const page = slug ? CITY_PAGES_BY_SLUG[slug] : undefined;

  usePageMeta(
    page
      ? {
          title: `Investissement hôtelier ${page.city} · COCOAM`,
          description: page.tagline,
          image: page.heroImage,
        }
      : undefined,
  );

  if (!page) {
    return <Navigate to="/" replace />;
  }

  return (
    <main className="bg-cocoam-cream">
      <section className="relative min-h-[50vh] overflow-hidden md:min-h-[58vh]">
        <OptimizedImage
          src={page.heroImage}
          alt=""
          width={1600}
          height={900}
          priority
          className="absolute inset-0 h-full w-full object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-cocoam-dark/85 via-cocoam-dark/40 to-cocoam-dark/25" />
        <div className="section-padding-x container-wide relative z-10 mx-auto flex min-h-[50vh] max-w-4xl flex-col justify-end pb-12 pt-[calc(var(--spacing-header)+env(safe-area-inset-top)+1rem)] md:min-h-[58vh]">
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-cocoam-cream/75">
            Investissement hôtelier · {page.region}
          </p>
          <h1 className="mt-4 text-4xl font-bold text-cocoam-cream md:text-5xl">{page.city}</h1>
          <p className="mt-4 max-w-2xl text-lg text-cocoam-cream/85">{page.tagline}</p>
        </div>
      </section>

      <Section tone="cream">
        <ScrollReveal>
          <p className="max-w-3xl text-lg leading-relaxed text-cocoam-dark/75">{page.intro}</p>
        </ScrollReveal>

        <div className="stack-xl grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {page.highlights.map((item) => (
            <div
              key={item.label}
              className="rounded-sm border border-cocoam-beige bg-cocoam-beige/20 px-4 py-5"
            >
              <p className="text-xs font-bold uppercase tracking-wider text-cocoam-dark/45">
                {item.label}
              </p>
              <p className="mt-2 text-lg font-bold text-cocoam-dark">{item.value}</p>
            </div>
          ))}
        </div>

        <ScrollReveal>
          <h2 className="stack-lg text-2xl font-bold text-cocoam-dark">Thèse d'investissement</h2>
          <ul className="space-y-3">
            {page.thesis.map((point) => (
              <li key={point} className="border-l-2 border-cocoam-red pl-4 text-cocoam-dark/75">
                {point}
              </li>
            ))}
          </ul>
        </ScrollReveal>

        <div className="stack-lg flex flex-wrap gap-4">
          {page.relatedProjectHref && (
            <Link
              to={page.relatedProjectHref}
              className="text-sm font-bold text-cocoam-red underline-offset-2 hover:underline"
            >
              {page.relatedProjectLabel} →
            </Link>
          )}
          <Button href="/contact">{CTA_LABEL}</Button>
        </div>
      </Section>
    </main>
  );
}

export default CityInvestmentPage;
