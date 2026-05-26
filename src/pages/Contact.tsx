import { Link } from "react-router-dom";
import {
  COMPLIANCE_DISCLAIMER,
  CONTACT_PAGE,
  INVESTOR_FAQ,
  RISK_WARNING,
  SITE_CONTACT,
} from "@/data/content";
import { ContactForm } from "@/components/ui/contact-form";
import { CocoamSymbol } from "@/components/ui/Logo";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Section } from "@/components/ui/Section";
import { usePageMeta } from "@/hooks/usePageMeta";

export function Contact() {
  usePageMeta();

  return (
    <main className="bg-cocoam-cream">
      <Section tone="cream" className="page-offset-top border-b border-cocoam-beige/60">
        <ScrollReveal>
          <div className="border-t border-cocoam-beige">
            <span className="-ml-1 -mt-3.5 block w-max bg-cocoam-cream px-4 text-xs font-bold uppercase tracking-[0.28em] text-cocoam-red md:-ml-2 md:px-6">
              {CONTACT_PAGE.eyebrow}
            </span>
          </div>

          <div className="stack-xl grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-14 xl:gap-16">
            <div>
              <h1 className="stack-sm text-3xl font-bold leading-tight text-cocoam-dark md:text-4xl lg:text-[2.75rem] lg:leading-[1.1]">
                {CONTACT_PAGE.title}
              </h1>
              <p className="stack-md max-w-xl text-base leading-relaxed text-cocoam-dark/65 md:text-lg">
                {CONTACT_PAGE.description}
              </p>

              <div className="stack-xl space-y-0 border-t border-cocoam-beige">
                {CONTACT_PAGE.reasons.map((reason, index) => (
                  <article key={reason.title} className="border-b border-cocoam-beige py-6 md:py-7">
                    <p className="text-xs font-bold uppercase tracking-[0.22em] text-cocoam-red">
                      0{index + 1}
                    </p>
                    <h2 className="mt-2 text-lg font-bold text-cocoam-dark md:text-xl">{reason.title}</h2>
                    <p className="mt-2 max-w-md text-sm leading-relaxed text-cocoam-dark/65 md:text-base">
                      {reason.description}
                    </p>
                  </article>
                ))}
              </div>

              <div className="stack-lg flex flex-wrap gap-8">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-cocoam-dark/45">Email</p>
                  <a
                    href={`mailto:${CONTACT_PAGE.email}`}
                    className="mt-2 block text-base font-medium text-cocoam-red hover:underline"
                  >
                    {CONTACT_PAGE.email}
                  </a>
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-cocoam-dark/45">Téléphone</p>
                  <a
                    href={`tel:${SITE_CONTACT.phone.replace(/\s/g, "")}`}
                    className="mt-2 block text-base font-medium text-cocoam-red hover:underline"
                  >
                    {SITE_CONTACT.phoneDisplay}
                  </a>
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-cocoam-dark/45">
                    Délai de réponse
                  </p>
                  <p className="mt-2 text-base text-cocoam-dark/75">{CONTACT_PAGE.responseTime}</p>
                </div>
              </div>
            </div>

            <div className="lg:pt-1">
              <div className="relative overflow-hidden rounded-sm border border-cocoam-beige bg-cocoam-cream p-6 shadow-lg shadow-cocoam-dark/5 md:p-8 lg:p-9">
                <div className="pointer-events-none absolute -right-8 -top-8 opacity-[0.05]">
                  <CocoamSymbol size={140} />
                </div>

                <p className="relative section-eyebrow">Formulaire</p>
                <h2 className="relative mt-3 text-xl font-bold text-cocoam-dark md:text-2xl">
                  Votre demande
                </h2>
                <p className="relative mt-2 text-sm text-cocoam-dark/55">
                  Tous les champs marqués * sont obligatoires.
                </p>

                <div className="relative mt-6 md:mt-8">
                  <ContactForm theme="light" idPrefix="contact-" layout="grid" />
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </Section>

      <Section tone="beige" className="border-b border-cocoam-beige/60">
        <ScrollReveal>
          <p className="section-eyebrow">FAQ investisseur</p>
          <h2 className="stack-sm text-2xl font-bold text-cocoam-dark md:text-3xl">
            Questions fréquentes
          </h2>
        </ScrollReveal>

        <dl className="stack-lg space-y-0">
          {INVESTOR_FAQ.map((item, index) => (
            <ScrollReveal key={item.question} delay={index * 60}>
              <div className="border-t border-cocoam-beige py-6 md:py-7">
                <dt className="text-lg font-bold text-cocoam-dark">{item.question}</dt>
                <dd className="mt-3 leading-relaxed text-cocoam-dark/70">{item.answer}</dd>
              </div>
            </ScrollReveal>
          ))}
        </dl>
      </Section>

      <Section tone="beige">
        <ScrollReveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="section-eyebrow">Confidentiel & sélectif</p>
            <p className="stack-md text-base leading-relaxed text-cocoam-dark/70 md:text-lg">
              COCOAM opère en club-deals restreints, avec des co-investisseurs alignés. Chaque demande
              est étudiée personnellement par l'équipe.
            </p>
            <Link
              to="/#opportunites"
              className="stack-md inline-flex text-sm font-bold text-cocoam-red underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cocoam-red"
            >
              Voir les opportunités en cours →
            </Link>
          </div>
        </ScrollReveal>
      </Section>

      <section className="section-padding-x py-10 md:py-12">
        <div className="container-wide mx-auto max-w-3xl space-y-3 text-xs leading-relaxed text-cocoam-dark/45">
          <p>{COMPLIANCE_DISCLAIMER}</p>
          <p>{RISK_WARNING}</p>
        </div>
      </section>
    </main>
  );
}
