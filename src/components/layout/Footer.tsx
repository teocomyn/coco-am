import { Link } from "react-router-dom";
import { COMPLIANCE_DISCLAIMER, RISK_WARNING } from "../../data/content";
import { Logo } from "../ui/Logo";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-cocoam-red text-cocoam-cream">
      <div className="section-padding container-wide relative">
        <div className="flex flex-col gap-12 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-sm">
            <Logo variant="cream" size="lg" />
            <p className="mt-6 text-sm leading-relaxed text-cocoam-cream/80">
              COCOAM, véhicule d'investissement du groupe Cocobiches.
            </p>
            <p className="mt-4 text-sm text-cocoam-cream/60">
              contact@cocoam.fr
              <br />
              [Adresse à compléter]
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2">
            <div>
              <h3 className="mb-4 text-sm font-bold uppercase tracking-wider">
                Navigation
              </h3>
              <ul className="space-y-2 text-sm text-cocoam-cream/80">
                <li>
                  <a href="#methode" className="hover:text-cocoam-cream">
                    Méthode
                  </a>
                </li>
                <li>
                  <a href="#equipe" className="hover:text-cocoam-cream">
                    Équipe
                  </a>
                </li>
                <li>
                  <a href="#portefeuille" className="hover:text-cocoam-cream">
                    Portefeuille
                  </a>
                </li>
                <li>
                  <Link to="/contact" className="hover:text-cocoam-cream">
                    Contact
                  </Link>
                </li>
                <li>
                  <a href="/#opportunites" className="hover:text-cocoam-cream">
                    Opportunités
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="mb-4 text-sm font-bold uppercase tracking-wider">
                Informations légales
              </h3>
              <ul className="space-y-2 text-sm text-cocoam-cream/80">
                <li>
                  <Link to="/mentions-legales" className="hover:text-cocoam-cream">
                    Mentions légales
                  </Link>
                </li>
                <li>
                  <Link
                    to="/politique-confidentialite"
                    className="hover:text-cocoam-cream"
                  >
                    Politique de confidentialité
                  </Link>
                </li>
                <li>
                  <button
                    type="button"
                    className="hover:text-cocoam-cream"
                    onClick={() =>
                      window.dispatchEvent(new CustomEvent("open-cookie-settings"))
                    }
                  >
                    Gestion des cookies
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16 space-y-4 border-t border-cocoam-cream/20 pt-8 text-xs leading-relaxed text-cocoam-cream/60">
          <p>{COMPLIANCE_DISCLAIMER}</p>
          <p>{RISK_WARNING}</p>
          <p>
            Statut réglementaire COCOAM : [À COMPLÉTER — ORIAS / AMF / CIF]
          </p>
          <p className="pt-4">© {new Date().getFullYear()} COCOAM. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
}
