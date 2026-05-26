import { Link } from "react-router-dom";
import { COMPLIANCE_DISCLAIMER, LEGAL_INFO, RISK_WARNING, SITE_CONTACT } from "../../data/content";
import { GOOGLE_BUSINESS_URL } from "@/seo/constants";
import { Logo } from "../ui/Logo";

export function Footer() {
  return (
    <footer className="site-footer section-red bg-cocoam-red text-cocoam-cream">
      <div className="section-inner container-wide mx-auto">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between lg:gap-12">
          <div className="max-w-sm">
            <Logo variant="cream" size="lg" />
            <p className="mt-5 text-sm leading-relaxed text-cocoam-cream/80">
              COCOAM, véhicule d'investissement du groupe {LEGAL_INFO.parentGroup}.
            </p>
            <p className="mt-4 text-sm text-cocoam-cream/60">
              <a href={`mailto:${SITE_CONTACT.email}`} className="hover:text-cocoam-cream">
                {SITE_CONTACT.email}
              </a>
              <br />
              <a href={`tel:${SITE_CONTACT.phone.replace(/\s/g, "")}`} className="hover:text-cocoam-cream">
                {SITE_CONTACT.phoneDisplay}
              </a>
              <br />
              {SITE_CONTACT.addressLine1}
              <br />
              {SITE_CONTACT.addressLine2}
            </p>
            <a
              href={SITE_CONTACT.linkedinOrg}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex text-sm font-medium text-cocoam-cream/75 underline-offset-4 hover:text-cocoam-cream hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cocoam-cream"
            >
              LinkedIn COCOAM →
            </a>
            {GOOGLE_BUSINESS_URL && (
              <a
                href={GOOGLE_BUSINESS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex text-sm font-medium text-cocoam-cream/75 underline-offset-4 hover:text-cocoam-cream hover:underline"
              >
                Google Business Profile →
              </a>
            )}
          </div>

          <div className="grid gap-8 sm:grid-cols-2">
            <div>
              <h3 className="mb-3 text-sm font-bold uppercase tracking-wider">Navigation</h3>
              <ul className="space-y-2 text-sm text-cocoam-cream/80">
                <li>
                  <a href="/#track-record" className="hover:text-cocoam-cream">
                    Track record
                  </a>
                </li>
                <li>
                  <a href="/#portefeuille" className="hover:text-cocoam-cream">
                    Portefeuille
                  </a>
                </li>
                <li>
                  <a href="/#methode" className="hover:text-cocoam-cream">
                    Méthode
                  </a>
                </li>
                <li>
                  <a href="/#equipe" className="hover:text-cocoam-cream">
                    Équipe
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
                <li>
                  <Link to="/insights" className="hover:text-cocoam-cream">
                    Insights
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="mb-3 text-sm font-bold uppercase tracking-wider">Informations légales</h3>
              <ul className="space-y-2 text-sm text-cocoam-cream/80">
                <li>
                  <Link to="/mentions-legales" className="hover:text-cocoam-cream">
                    Mentions légales
                  </Link>
                </li>
                <li>
                  <Link to="/politique-confidentialite" className="hover:text-cocoam-cream">
                    Politique de confidentialité
                  </Link>
                </li>
                <li>
                  <button
                    type="button"
                    className="hover:text-cocoam-cream focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cocoam-cream"
                    onClick={() => window.dispatchEvent(new CustomEvent("open-cookie-settings"))}
                  >
                    Gestion des cookies
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 space-y-4 border-t border-cocoam-cream/20 pt-8 text-xs leading-relaxed text-cocoam-cream/60 md:mt-12">
          <p>{COMPLIANCE_DISCLAIMER}</p>
          <p>{RISK_WARNING}</p>
          <p>Statut réglementaire : {LEGAL_INFO.regulatory}</p>
          <p className="pt-2">© {new Date().getFullYear()} COCOAM. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
}
