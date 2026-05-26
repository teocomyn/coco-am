import { useState, type FormEvent } from "react";
import { COMPLIANCE_DISCLAIMER, CONTACT_TYPES } from "../../data/content";
import { Button } from "../ui/Button";
import { CocoamWatermark } from "../ui/Logo";
import { ScrollReveal } from "../ui/ScrollReveal";

export function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [consent, setConsent] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!consent) return;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="relative overflow-hidden bg-cocoam-red section-padding">
      <CocoamWatermark
        variant="cream"
        className="left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.06]"
      />

      <div className="container-narrow relative">
        <ScrollReveal>
          <h2 className="text-3xl font-bold text-cocoam-cream md:text-4xl lg:text-5xl">
            Construisons la prochaine opération ensemble.
          </h2>
          <p className="mt-6 max-w-2xl text-lg text-cocoam-cream/85">
            Vous êtes investisseur, family office, ou vous souhaitez nous
            présenter un actif hôtelier ? Parlons-en.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={150}>
          {submitted ? (
            <div className="mt-12 rounded-sm bg-cocoam-cream/10 p-8 text-cocoam-cream">
              <p className="text-lg font-medium">
                Merci pour votre message. L'équipe COCOAM vous recontactera
                prochainement.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-12 max-w-xl space-y-5">
              <div>
                <label htmlFor="name" className="mb-2 block text-sm font-medium text-cocoam-cream">
                  Nom *
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  className="w-full rounded-sm border border-cocoam-cream/30 bg-cocoam-cream/10 px-4 py-3 text-cocoam-cream placeholder:text-cocoam-cream/50 focus:border-cocoam-cream focus:outline-none"
                  placeholder="Votre nom"
                />
              </div>

              <div>
                <label htmlFor="email" className="mb-2 block text-sm font-medium text-cocoam-cream">
                  Email *
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  className="w-full rounded-sm border border-cocoam-cream/30 bg-cocoam-cream/10 px-4 py-3 text-cocoam-cream placeholder:text-cocoam-cream/50 focus:border-cocoam-cream focus:outline-none"
                  placeholder="votre@email.com"
                />
              </div>

              <div>
                <label htmlFor="phone" className="mb-2 block text-sm font-medium text-cocoam-cream">
                  Téléphone
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  className="w-full rounded-sm border border-cocoam-cream/30 bg-cocoam-cream/10 px-4 py-3 text-cocoam-cream placeholder:text-cocoam-cream/50 focus:border-cocoam-cream focus:outline-none"
                  placeholder="Optionnel"
                />
              </div>

              <div>
                <label htmlFor="type" className="mb-2 block text-sm font-medium text-cocoam-cream">
                  Vous êtes *
                </label>
                <select
                  id="type"
                  name="type"
                  required
                  className="w-full rounded-sm border border-cocoam-cream/30 bg-cocoam-cream/10 px-4 py-3 text-cocoam-cream focus:border-cocoam-cream focus:outline-none"
                  defaultValue=""
                >
                  <option value="" disabled className="text-cocoam-dark">
                    Sélectionnez
                  </option>
                  {CONTACT_TYPES.map((type) => (
                    <option key={type} value={type} className="text-cocoam-dark">
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="message" className="mb-2 block text-sm font-medium text-cocoam-cream">
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={4}
                  className="w-full resize-none rounded-sm border border-cocoam-cream/30 bg-cocoam-cream/10 px-4 py-3 text-cocoam-cream placeholder:text-cocoam-cream/50 focus:border-cocoam-cream focus:outline-none"
                  placeholder="Votre message"
                />
              </div>

              <label className="flex items-start gap-3 text-sm text-cocoam-cream/80">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  required
                  className="mt-1 h-4 w-4 rounded border-cocoam-cream/30 accent-cocoam-cream"
                />
                <span>
                  J'accepte que mes données soient traitées conformément à la{" "}
                  <a href="/politique-confidentialite" className="underline hover:text-cocoam-cream">
                    politique de confidentialité
                  </a>
                  . *
                </span>
              </label>

              <Button type="submit" variant="cream" disabled={!consent}>
                Envoyer
              </Button>
            </form>
          )}
        </ScrollReveal>

        <p className="mt-12 max-w-xl text-xs leading-relaxed text-cocoam-cream/50">
          {COMPLIANCE_DISCLAIMER}
        </p>
      </div>
    </section>
  );
}
