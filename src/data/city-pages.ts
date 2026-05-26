export type CityPageContent = {
  slug: string;
  city: string;
  region: string;
  heroImage: string;
  tagline: string;
  intro: string;
  highlights: readonly { label: string; value: string }[];
  thesis: readonly string[];
  relatedProjectHref?: string;
  relatedProjectLabel?: string;
};

export const CITY_PAGES: readonly CityPageContent[] = [
  {
    slug: "la-rochelle",
    city: "La Rochelle",
    region: "Nouvelle-Aquitaine · Côte atlantique",
    heroImage: "/images/projects/le-rupella/hero.webp",
    tagline: "Un marché atlantique en tension, propice aux repositionnements opportunistes.",
    intro:
      "La Rochelle concentre tourisme premium, clientèle événementiel et forte attractivité résidentielle. COCOAM y structure des club-deals sur des actifs à repositionner, avec une approche opérationnelle de bout en bout.",
    highlights: [
      { label: "Pipe actif", value: "Le Rupella" },
      { label: "Format", value: "Club-deal 3★" },
      { label: "Thèse", value: "Rénovation intégrale" },
      { label: "Horizon", value: "4–7 ans" },
    ],
    thesis: [
      "Acquisition off-market du fonds de commerce et des murs",
      "Repositionnement 3 étoiles avec expérience locale différenciante",
      "Pilotage travaux et montée en RevPAR sur un marché défendable",
    ],
    relatedProjectHref: "/projets/le-rupella",
    relatedProjectLabel: "Découvrir Le Rupella",
  },
  {
    slug: "versailles",
    city: "Versailles",
    region: "Île-de-France · Paris Ouest",
    heroImage: "/images/portfolio/residence-du-berry.webp",
    tagline: "Un marché institutionnel et touristique premium, porté par Paris.",
    intro:
      "Versailles est un territoire stratégique pour l'investissement hôtelier : tourisme patrimonial, événementiel et clientèle affaires parisienne. COCOAM y préside plusieurs club-deals et opère un portefeuille d'actifs 4 étoiles.",
    highlights: [
      { label: "Actifs", value: "4 au portefeuille" },
      { label: "Format", value: "4 étoiles" },
      { label: "Rôle", value: "Présidence & AM" },
      { label: "Track record", value: "Rhétorès / Cocobiches" },
    ],
    thesis: [
      "Sourcing off-market d'actifs sous-exploités",
      "Repositionnement 4 étoiles et montée en gamme",
      "Pilotage opérationnel quotidien par l'équipe COCOAM",
    ],
    relatedProjectHref: "/projets/residence-du-berry",
    relatedProjectLabel: "Hôtel La Résidence du Berry",
  },
] as const;

export const CITY_PAGES_BY_SLUG = Object.fromEntries(
  CITY_PAGES.map((page) => [page.slug, page]),
) as Record<string, CityPageContent>;
