import { useEffect, useState } from "react";

const STORAGE_KEY = "cocoam-cookie-consent";

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem(STORAGE_KEY);
    if (!consent) setVisible(true);

    const openSettings = () => setVisible(true);
    window.addEventListener("open-cookie-settings", openSettings);
    return () => window.removeEventListener("open-cookie-settings", openSettings);
  }, []);

  const accept = () => {
    localStorage.setItem(STORAGE_KEY, "accepted");
    setVisible(false);
  };

  const refuse = () => {
    localStorage.setItem(STORAGE_KEY, "refused");
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-[60] border-t border-cocoam-beige bg-cocoam-cream p-4 shadow-lg md:p-6"
      role="dialog"
      aria-label="Gestion des cookies"
    >
      <div className="container-wide flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <p className="max-w-2xl text-sm leading-relaxed text-cocoam-dark/80">
          Nous utilisons des cookies pour améliorer votre expérience et analyser
          le trafic du site. Vous pouvez accepter ou refuser leur utilisation.
          Consultez notre{" "}
          <a href="/politique-confidentialite" className="text-cocoam-red underline">
            politique de confidentialité
          </a>
          .
        </p>
        <div className="flex shrink-0 gap-3">
          <button
            type="button"
            onClick={refuse}
            className="rounded-sm border border-cocoam-dark/20 px-5 py-2.5 text-sm font-medium transition-colors hover:border-cocoam-dark/40"
          >
            Refuser
          </button>
          <button
            type="button"
            onClick={accept}
            className="rounded-sm bg-cocoam-red px-5 py-2.5 text-sm font-medium text-cocoam-cream transition-colors hover:bg-[#8a151b]"
          >
            Accepter
          </button>
        </div>
      </div>
    </div>
  );
}
