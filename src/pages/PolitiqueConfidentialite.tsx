import { Link } from "react-router-dom";
import { LEGAL_INFO, SITE_CONTACT } from "../data/content";
import { usePageMeta } from "@/hooks/usePageMeta";

export function PolitiqueConfidentialite() {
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
        <h1 className="stack-lg text-3xl font-bold">Politique de confidentialité</h1>

        <div className="stack-md space-y-6 text-cocoam-dark/80">
          <section>
            <h2 className="text-xl font-bold text-cocoam-dark">Responsable du traitement</h2>
            <p className="mt-2">
              {LEGAL_INFO.companyName}, véhicule d'investissement du groupe {LEGAL_INFO.parentGroup}.
              <br />
              Contact : {SITE_CONTACT.email}
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-cocoam-dark">Données collectées</h2>
            <p className="mt-2">
              Via le formulaire de contact, nous collectons : nom, adresse email, numéro de téléphone
              (optionnel), profil investisseur, montant indicatif, horizon d'investissement, source de
              contact et message. Des cookies techniques peuvent être utilisés avec votre consentement.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-cocoam-dark">Finalités</h2>
            <p className="mt-2">
              Les données sont traitées pour répondre à vos demandes de contact, établir des relations
              d'investissement et améliorer notre site.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-cocoam-dark">Vos droits</h2>
            <p className="mt-2">
              Conformément au RGPD, vous disposez d'un droit d'accès, de rectification, d'effacement,
              de limitation, d'opposition et de portabilité. Contactez-nous à {SITE_CONTACT.email} pour
              exercer vos droits.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-cocoam-dark">Cookies</h2>
            <p className="mt-2">
              Vous pouvez accepter ou refuser les cookies via la bannière affichée lors de votre première
              visite. Vous pouvez modifier votre choix à tout moment via le lien « Gestion des cookies » en
              pied de page.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
