import { useEffect } from "react";
import { Link } from "react-router-dom";
import {
  COMPLIANCE_DISCLAIMER,
  CONTACT_PAGE,
  RISK_WARNING,
} from "@/data/content";
import { ContactForm } from "@/components/ui/contact-form";
import { CocoamSymbol } from "@/components/ui/Logo";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function Contact() {
  useEffect(() => {
    document.title = "Contact — COCOAM";
    return () => {
      document.title = "COCOAM - Investissement et club-deals hôteliers";
    };
  }, []);

  return (
    <main className="bg-cocoam-cream">
      {/* En-tête */}
      <section className="section-padding border-b border-cocoam-beige/60 pt-28 md:pt-32">
        <div className="container-wide mx-auto max-w-6xl">
          <ScrollReveal>
            <div className="border-t border-cocoam-beige">
              <span className="-ml-1 -mt-3.5 block w-max bg-cocoam-cream px-4 text-xs font-bold uppercase tracking-[0.28em] text-cocoam-red md:-ml-2 md:px-6">
                {CONTACT_PAGE.eyebrow}
              </span>
            </div>

            <div className="mt-10 grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-16 xl:gap-20">
              {/* Colonne gauche — intro */}
              <div>
                <h1 className="text-3xl font-bold leading-tight text-cocoam-dark md:text-4xl lg:text-[2.75rem] lg:leading-[1.1]">
                  {CONTACT_PAGE.title}
                </h1>
                <p className="mt-5 max-w-xl text-base leading-relaxed text-cocoam-dark/65 md:text-lg">
                  {CONTACT_PAGE.description}
                </p>

                <div className="mt-10 space-y-0 border-t border-cocoam-beige">
                  {CONTACT_PAGE.reasons.map((reason, index) => (
                    <article
                      key={reason.title}
                      className="border-b border-cocoam-beige py-6 md:py-7"
                    >
                      <p className="text-xs font-bold uppercase tracking-[0.22em] text-cocoam-red">
                        0{index + 1}
                      </p>
                      <h2 className="mt-2 text-lg font-bold text-cocoam-dark md:text-xl">
                        {reason.title}
                      </h2>
                      <p className="mt-2 max-w-md text-sm leading-relaxed text-cocoam-dark/65 md:text-base">
                        {reason.description}
                      </p>
                    </article>
                  ))}
                </div>

                <div className="mt-10 flex flex-wrap gap-8">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-cocoam-dark/45">
                      Email
                    </p>
                    <a
                      href={`mailto:${CONTACT_PAGE.email}`}
                      className="mt-2 block text-base font-medium text-cocoam-red hover:underline"
                    >
                      {CONTACT_PAGE.email}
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

              {/* Colonne droite — formulaire */}
              <div className="lg:pt-2">
                <div className="relative overflow-hidden rounded-sm border border-cocoam-beige bg-cocoam-cream p-6 shadow-lg shadow-cocoam-dark/5 md:p-8 lg:p-10">
                  <div className="pointer-events-none absolute -right-8 -top-8 opacity-[0.05]">
                    <CocoamSymbol size={140} />
                  </div>

                  <p className="relative text-sm font-bold uppercase tracking-[0.22em] text-cocoam-red">
                    Formulaire
                  </p>
                  <p className="relative mt-2 text-sm text-cocoam-dark/55">
                    Tous les champs marqués * sont obligatoires.
                  </p>

                  <div className="relative mt-8">
                    <ContactForm theme="light" idPrefix="contact-" layout="grid" />
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Bandeau confiance */}
      <section className="section-padding bg-cocoam-beige/25">
        <div className="container-wide mx-auto max-w-4xl text-center">
          <ScrollReveal>
            <p className="text-xs font-bold uppercase tracking-[0.28em] text-cocoam-red">
              Confidentiel & sélectif
            </p>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-cocoam-dark/70 md:text-lg">
              COCOAM opère en club-deals restreints, avec des co-investisseurs alignés. Chaque
              demande est étudiée personnellement par l'équipe.
            </p>
            <Link
              to="/#opportunites"
              className="mt-6 inline-flex text-sm font-bold text-cocoam-red underline-offset-4 hover:underline"
            >
              Voir les opportunités en cours →
            </Link>
          </ScrollReveal>
        </div>
      </section>

      {/* Mentions */}
      <section className="border-t border-cocoam-beige/60 px-6 py-10 md:px-10 lg:px-16">
        <div className="container-wide mx-auto max-w-3xl space-y-3 text-xs leading-relaxed text-cocoam-dark/45">
          <p>{COMPLIANCE_DISCLAIMER}</p>
          <p>{RISK_WARNING}</p>
        </div>
      </section>
    </main>
  );
}
