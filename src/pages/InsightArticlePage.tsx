import { Link, Navigate, useParams } from "react-router-dom";
import { CTA_LABEL } from "@/data/content";
import { INSIGHTS_BY_SLUG } from "@/data/insights";
import { Button } from "@/components/ui/Button";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Section } from "@/components/ui/Section";
import { usePageMeta } from "@/hooks/usePageMeta";

export function InsightArticlePage() {
  const { slug } = useParams<{ slug: string }>();
  const article = slug ? INSIGHTS_BY_SLUG[slug] : undefined;

  usePageMeta(
    article
      ? {
          title: `${article.title} · COCOAM Insights`,
          description: article.excerpt,
          type: "article",
        }
      : undefined,
  );

  if (!article) {
    return <Navigate to="/insights" replace />;
  }

  return (
    <main className="bg-cocoam-cream">
      <Section tone="cream" className="page-offset-top" innerClassName="max-w-3xl">
        <ScrollReveal>
          <Link to="/insights" className="text-sm font-medium text-cocoam-red hover:underline">
            ← Insights
          </Link>
          <time className="mt-6 block text-xs font-bold uppercase tracking-wider text-cocoam-red">
            {new Date(article.publishedAt).toLocaleDateString("fr-FR", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}{" "}
            · {article.readMinutes} min de lecture
          </time>
          <h1 className="stack-sm text-3xl font-bold leading-tight text-cocoam-dark md:text-4xl">
            {article.title}
          </h1>
          <p className="stack-md text-lg text-cocoam-dark/70">{article.excerpt}</p>
        </ScrollReveal>

        <div className="stack-xl space-y-8">
          {article.sections.map((section) => (
            <ScrollReveal key={section.heading ?? section.paragraphs[0]}>
              {section.heading && (
                <h2 className="text-xl font-bold text-cocoam-dark md:text-2xl">{section.heading}</h2>
              )}
              {section.paragraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className={`leading-relaxed text-cocoam-dark/75 ${section.heading ? "mt-3" : ""}`}
                >
                  {paragraph}
                </p>
              ))}
            </ScrollReveal>
          ))}
        </div>

        <div className="stack-xl border-t border-cocoam-beige pt-8">
          <Button href="/contact">{CTA_LABEL}</Button>
        </div>
      </Section>
    </main>
  );
}

export default InsightArticlePage;
