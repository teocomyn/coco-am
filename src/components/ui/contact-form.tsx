import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import {
  CONTACT_SOURCES,
  CONTACT_TYPES,
  INVESTMENT_AMOUNTS,
  INVESTMENT_HORIZONS,
} from "@/data/content";
import { Button } from "@/components/ui/Button";

type ContactFormTheme = "light" | "dark";

interface ContactFormProps {
  theme?: ContactFormTheme;
  idPrefix?: string;
  className?: string;
  layout?: "stack" | "grid";
}

const FORMSPREE_ENDPOINT = import.meta.env.VITE_FORMSPREE_ID
  ? `https://formspree.io/f/${import.meta.env.VITE_FORMSPREE_ID}`
  : null;

const themeStyles: Record<
  ContactFormTheme,
  {
    label: string;
    input: string;
    success: string;
    error: string;
    consent: string;
    consentLink: string;
    submit: "primary" | "cream";
  }
> = {
  light: {
    label: "text-cocoam-dark/80",
    input:
      "border-cocoam-beige bg-cocoam-cream text-cocoam-dark placeholder:text-cocoam-dark/35 focus:border-cocoam-red/40 focus:ring-2 focus:ring-cocoam-red/10",
    success: "border-cocoam-beige bg-cocoam-beige/30 text-cocoam-dark",
    error: "border-cocoam-red/30 bg-cocoam-red/5 text-cocoam-dark",
    consent: "text-cocoam-dark/65",
    consentLink: "text-cocoam-red hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cocoam-red",
    submit: "primary",
  },
  dark: {
    label: "text-cocoam-cream",
    input:
      "border-cocoam-cream/30 bg-cocoam-cream/10 text-cocoam-cream placeholder:text-cocoam-cream/50 focus:border-cocoam-cream focus:ring-2 focus:ring-cocoam-cream/20",
    success: "bg-cocoam-cream/10 text-cocoam-cream",
    error: "border-cocoam-cream/40 bg-cocoam-cream/10 text-cocoam-cream",
    consent: "text-cocoam-cream/80",
    consentLink: "underline hover:text-cocoam-cream focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cocoam-cream",
    submit: "cream",
  },
};

export function ContactForm({
  theme = "light",
  idPrefix = "",
  className = "",
  layout = "grid",
}: ContactFormProps) {
  const [submitted, setSubmitted] = useState(false);
  const [consent, setConsent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const styles = themeStyles[theme];
  const fieldId = (name: string) => `${idPrefix}${name}`;

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!consent) return;

    setLoading(true);
    setError(null);

    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      if (FORMSPREE_ENDPOINT) {
        const response = await fetch(FORMSPREE_ENDPOINT, {
          method: "POST",
          body: formData,
          headers: { Accept: "application/json" },
        });

        if (!response.ok) {
          throw new Error("network");
        }
      } else {
        await new Promise((resolve) => setTimeout(resolve, 800));
      }

      setSubmitted(true);
      form.reset();
      setConsent(false);
    } catch {
      setError(
        "L'envoi a échoué. Réessayez ou écrivez-nous directement à contact@cocoam.fr.",
      );
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div
        className={`rounded-sm border p-8 md:p-10 ${styles.success} ${className}`}
        role="status"
      >
        <p className="text-lg font-medium leading-relaxed">
          Merci pour votre message. L'équipe COCOAM vous recontactera prochainement.
        </p>
      </div>
    );
  }

  const formLayout =
    layout === "grid"
      ? "grid gap-5 md:grid-cols-2 md:gap-x-6 md:gap-y-5"
      : "space-y-5";

  const inputClass = `w-full rounded-sm border px-4 py-3 transition-colors focus:outline-none ${styles.input}`;

  return (
    <form onSubmit={handleSubmit} className={`${formLayout} ${className}`} noValidate>
      <div className={layout === "grid" ? "md:col-span-2" : undefined}>
        <label htmlFor={fieldId("name")} className={`mb-2 block text-sm font-medium ${styles.label}`}>
          Nom *
        </label>
        <input
          id={fieldId("name")}
          name="name"
          type="text"
          required
          autoComplete="name"
          className={inputClass}
          placeholder="Votre nom"
        />
      </div>

      <div>
        <label htmlFor={fieldId("email")} className={`mb-2 block text-sm font-medium ${styles.label}`}>
          Email *
        </label>
        <input
          id={fieldId("email")}
          name="email"
          type="email"
          required
          autoComplete="email"
          className={inputClass}
          placeholder="votre@email.com"
        />
      </div>

      <div>
        <label htmlFor={fieldId("phone")} className={`mb-2 block text-sm font-medium ${styles.label}`}>
          Téléphone
        </label>
        <input
          id={fieldId("phone")}
          name="phone"
          type="tel"
          autoComplete="tel"
          className={inputClass}
          placeholder="Optionnel"
        />
      </div>

      <div className={layout === "grid" ? "md:col-span-2" : undefined}>
        <label htmlFor={fieldId("type")} className={`mb-2 block text-sm font-medium ${styles.label}`}>
          Vous êtes *
        </label>
        <select
          id={fieldId("type")}
          name="type"
          required
          defaultValue=""
          className={inputClass}
        >
          <option value="" disabled>
            Sélectionnez
          </option>
          {CONTACT_TYPES.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor={fieldId("amount")} className={`mb-2 block text-sm font-medium ${styles.label}`}>
          Montant indicatif
        </label>
        <select id={fieldId("amount")} name="amount" defaultValue="" className={inputClass}>
          <option value="">Sélectionnez (optionnel)</option>
          {INVESTMENT_AMOUNTS.map((amount) => (
            <option key={amount} value={amount}>
              {amount}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor={fieldId("horizon")} className={`mb-2 block text-sm font-medium ${styles.label}`}>
          Horizon d'investissement
        </label>
        <select id={fieldId("horizon")} name="horizon" defaultValue="" className={inputClass}>
          <option value="">Sélectionnez (optionnel)</option>
          {INVESTMENT_HORIZONS.map((horizon) => (
            <option key={horizon} value={horizon}>
              {horizon}
            </option>
          ))}
        </select>
      </div>

      <div className={layout === "grid" ? "md:col-span-2" : undefined}>
        <label htmlFor={fieldId("source")} className={`mb-2 block text-sm font-medium ${styles.label}`}>
          Comment nous avez-vous connus ?
        </label>
        <select id={fieldId("source")} name="source" defaultValue="" className={inputClass}>
          <option value="">Sélectionnez (optionnel)</option>
          {CONTACT_SOURCES.map((source) => (
            <option key={source} value={source}>
              {source}
            </option>
          ))}
        </select>
      </div>

      <div className={layout === "grid" ? "md:col-span-2" : undefined}>
        <label htmlFor={fieldId("message")} className={`mb-2 block text-sm font-medium ${styles.label}`}>
          Message *
        </label>
        <textarea
          id={fieldId("message")}
          name="message"
          required
          rows={layout === "grid" ? 5 : 4}
          className={`${inputClass} resize-none`}
          placeholder="Décrivez votre projet, votre profil ou votre demande…"
        />
      </div>

      <label
        className={`flex items-start gap-3 text-sm ${styles.consent} ${layout === "grid" ? "md:col-span-2" : ""}`}
      >
        <input
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          required
          className="mt-1 h-4 w-4 shrink-0 rounded border-cocoam-beige accent-cocoam-red"
        />
        <span>
          J'accepte que mes données soient traitées conformément à la{" "}
          <Link to="/politique-confidentialite" className={styles.consentLink}>
            politique de confidentialité
          </Link>
          . *
        </span>
      </label>

      {error && (
        <div
          className={`rounded-sm border p-4 text-sm ${styles.error} ${layout === "grid" ? "md:col-span-2" : ""}`}
          role="alert"
        >
          {error}
        </div>
      )}

      <div className={layout === "grid" ? "md:col-span-2" : undefined}>
        <Button
          type="submit"
          variant={styles.submit}
          disabled={!consent || loading}
          className="min-w-[10rem]"
          arrow={false}
        >
          {loading ? "Envoi en cours…" : "Envoyer"}
        </Button>
      </div>
    </form>
  );
}

export default ContactForm;
