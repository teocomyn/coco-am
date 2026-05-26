import { Link } from "react-router-dom";
import { Header } from "../components/layout/Header";

export function PolitiqueConfidentialite() {
  return (
    <>
      <Header />
      <main className="section-padding pt-32">
        <div className="container-narrow">
          <Link to="/" className="text-sm text-cocoam-red hover:underline">
            ← Retour à l'accueil
          </Link>
          <h1 className="mt-8 text-3xl font-bold">Politique de confidentialité</h1>

          <div className="mt-8 space-y-6 text-cocoam-dark/80">
            <section>
              <h2 className="text-xl font-bold text-cocoam-dark">
                Responsable du traitement
              </h2>
              <p className="mt-2">
                COCOAM, véhicule d'investissement du groupe Cocobiches.
                Contact : contact@cocoam.fr
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-cocoam-dark">
                Données collectées
              </h2>
              <p className="mt-2">
                Via le formulaire de contact, nous collectons : nom, adresse
                email, numéro de téléphone (optionnel), profil investisseur et
                message. Des cookies techniques et analytiques peuvent être
                utilisés avec votre consentement.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-cocoam-dark">Finalités</h2>
              <p className="mt-2">
                Les données sont traitées pour répondre à vos demandes de contact,
                établir des relations d'investissement et améliorer notre site.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-cocoam-dark">Vos droits</h2>
              <p className="mt-2">
                Conformément au RGPD, vous disposez d'un droit d'accès, de
                rectification, d'effacement, de limitation, d'opposition et de
                portabilité. Contactez-nous à contact@cocoam.fr pour exercer vos
                droits.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-cocoam-dark">Cookies</h2>
              <p className="mt-2">
                Vous pouvez accepter ou refuser les cookies via la bannière
                affichée lors de votre première visite. Vous pouvez modifier votre
                choix à tout moment via le lien « Gestion des cookies » en pied de
                page.
              </p>
            </section>
          </div>
        </div>
      </main>
    </>
  );
}
