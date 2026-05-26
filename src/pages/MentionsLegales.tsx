import { Link } from "react-router-dom";
import { Header } from "../components/layout/Header";
import { COMPLIANCE_DISCLAIMER, RISK_WARNING } from "../data/content";

export function MentionsLegales() {
  return (
    <>
      <Header />
      <main className="section-padding pt-32">
        <div className="container-narrow prose-cocoam">
          <Link to="/" className="text-sm text-cocoam-red hover:underline">
            ← Retour à l'accueil
          </Link>
          <h1 className="mt-8 text-3xl font-bold">Mentions légales</h1>

          <div className="mt-8 space-y-6 text-cocoam-dark/80">
            <section>
              <h2 className="text-xl font-bold text-cocoam-dark">Éditeur du site</h2>
              <p className="mt-2">
                COCOAM — Véhicule d'investissement du groupe Cocobiches
                <br />
                [Raison sociale à compléter]
                <br />
                [Adresse à compléter]
                <br />
                [SIRET à compléter]
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-cocoam-dark">Directeur de la publication</h2>
              <p className="mt-2">François Comyn</p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-cocoam-dark">Hébergement</h2>
              <p className="mt-2">[Hébergeur à compléter]</p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-cocoam-dark">Statut réglementaire</h2>
              <p className="mt-2">[ORIAS / AMF / CIF — À COMPLÉTER]</p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-cocoam-dark">Avertissement</h2>
              <p className="mt-2">{COMPLIANCE_DISCLAIMER}</p>
              <p className="mt-2">{RISK_WARNING}</p>
            </section>
          </div>
        </div>
      </main>
    </>
  );
}
