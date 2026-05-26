import { Link } from "react-router-dom";
import { COMPLIANCE_DISCLAIMER, LEGAL_INFO, RISK_WARNING, SITE_CONTACT } from "../data/content";
import { usePageMeta } from "@/hooks/usePageMeta";

export function MentionsLegales() {
  usePageMeta();
  return (
    <main className="page-offset-top section section-cream">
      <div className="section-inner container-narrow">
        <Link
          to="/"
          className="text-sm text-cocoam-red hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cocoam-red"
        >
          ← Retour à l'accueil
        </Link>
        <h1 className="stack-lg text-3xl font-bold">Mentions légales</h1>

        <div className="stack-md space-y-6 text-cocoam-dark/80">
          <section>
            <h2 className="text-xl font-bold text-cocoam-dark">Éditeur du site</h2>
            <p className="mt-2">
              {LEGAL_INFO.companyName} · {LEGAL_INFO.legalForm}
              <br />
              Véhicule d'investissement du groupe {LEGAL_INFO.parentGroup}
              <br />
              {SITE_CONTACT.addressLine1}
              <br />
              {SITE_CONTACT.addressLine2}
              <br />
              {LEGAL_INFO.rcs}
              <br />
              {LEGAL_INFO.capital}
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-cocoam-dark">Directeur de la publication</h2>
            <p className="mt-2">{LEGAL_INFO.publisher}</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-cocoam-dark">Contact</h2>
            <p className="mt-2">
              Email : {SITE_CONTACT.email}
              <br />
              Téléphone : {SITE_CONTACT.phoneDisplay}
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-cocoam-dark">Hébergement</h2>
            <p className="mt-2">{LEGAL_INFO.hosting}</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-cocoam-dark">Statut réglementaire</h2>
            <p className="mt-2">{LEGAL_INFO.regulatory}</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-cocoam-dark">Avertissement</h2>
            <p className="mt-2">{COMPLIANCE_DISCLAIMER}</p>
            <p className="mt-2">{RISK_WARNING}</p>
          </section>
        </div>
      </div>
    </main>
  );
}
