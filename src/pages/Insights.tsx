import { Link } from "react-router-dom";
import { CTA_LABEL } from "@/data/content";
import { INSIGHT_ARTICLES } from "@/data/insights";
import { Button } from "@/components/ui/Button";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Section } from "@/components/ui/Section";
import { usePageMeta } from "@/hooks/usePageMeta";

export function Insights() {
  usePageMeta();

  return (
    <main className="bg-cocoam-cream">
      <Section tone="cream" className="page-offset-top">
        <ScrollReveal>
          <p className="section-eyebrow">Insights</p>
          <h1 className="stack-sm text-3xl font-bold text-cocoam-dark md:text-4xl lg:text-5xl">
            Club-deals hôteliers · analyses & méthode
          </h1>
          <p className="stack-md max-w-2xl text-base leading-relaxed text-cocoam-dark/70 md:text-lg">
            Retours d'expérience sur l'investissement hôtelier, le sourcing off-market et la
            structuration de club-deals.
          </p>
        </ScrollReveal>

        <div className="stack-xl grid gap-6 md:grid-cols-2">
          {INSIGHT_ARTICLES.map((article, index) => (
            <ScrollReveal key={article.slug} delay={index * 80}>
              <article className="flex h-full flex-col rounded-sm border border-cocoam-beige bg-cocoam-cream p-6 shadow-sm">
                <time className="text-xs font-bold uppercase tracking-wider text-cocoam-red">
                  {new Date(article.publishedAt).toLocaleDateString("fr-FR", {
                    year: "numeric",
                    month: "long",
                  })}{" "}
                  · {article.readMinutes} min
                </time>
                <h2 className="mt-3 text-xl font-bold text-cocoam-dark">{article.title}</h2>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-cocoam-dark/70">
                  {article.excerpt}
                </p>
                <Link
                  to={`/insights/${article.slug}`}
                  className="mt-5 text-sm font-bold text-cocoam-red underline-offset-2 hover:underline"
                >
                  Lire l'article →
                </Link>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </Section>

      <Section tone="beige">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-base text-cocoam-dark/70">
            Vous souhaitez approfondir une thèse d'investissement avec l'équipe ?
          </p>
          <Button href="/contact" className="mt-6">
            {CTA_LABEL}
          </Button>
        </div>
      </Section>
    </main>
  );
}

export default Insights;
