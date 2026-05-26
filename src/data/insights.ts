export type InsightArticle = {
  slug: string;
  title: string;
  excerpt: string;
  publishedAt: string;
  readMinutes: number;
  sections: readonly {
    heading?: string;
    paragraphs: readonly string[];
  }[];
};

export const INSIGHT_ARTICLES: readonly InsightArticle[] = [
  {
    slug: "comment-structurer-un-club-deal-hotelier",
    title: "Comment structurer un club-deal hôtelier",
    excerpt:
      "Ticket, gouvernance, holding, pacte d'actionnaires : les fondamentaux pour monter une opération hôtelière alignée entre co-investisseurs.",
    publishedAt: "2026-05-01",
    readMinutes: 6,
    sections: [
      {
        paragraphs: [
          "Un club-deal hôtelier efficace repose sur une structure juridique claire, des co-investisseurs alignés sur la thèse et une gouvernance opérationnelle sans couche intermédiaire.",
          "Chez COCOAM, chaque opération est montée ad hoc : holding, SCI ou SAS selon l'actif, avec documentation adaptée au profil des investisseurs (family office, privés, apporteurs).",
        ],
      },
      {
        heading: "Ticket et durée",
        paragraphs: [
          "Le ticket d'entrée varie selon l'opération et le calendrier travaux. L'horizon cible se situe généralement entre 4 et 7 ans, avec une stratégie de sortie définie dès la structuration.",
        ],
      },
      {
        heading: "Gouvernance",
        paragraphs: [
          "Le président du club-deal pilote le sourcing, la structuration et le reporting. Les co-investisseurs reçoivent un reporting trimestriel : KPIs opérationnels, avancement travaux, situation financière.",
        ],
      },
    ],
  },
  {
    slug: "off-market-hotellerie",
    title: "Off-market en hôtellerie : pourquoi les meilleures opérations ne sont pas en vitrine",
    excerpt:
      "Les opportunités les plus intéressantes en hôtellerie passent rarement par les circuits classiques. Retour sur notre approche de sourcing.",
    publishedAt: "2026-05-15",
    readMinutes: 5,
    sections: [
      {
        paragraphs: [
          "En hôtellerie, les actifs les plus attractifs sont souvent vendus discrètement : transmission familiale, restructuration, fonds en sortie ou hôteliers en recherche d'associé.",
          "COCOAM s'appuie sur un réseau de 15+ ans en asset management hôtelier et sur le réseau Rhétorès pour accéder à des dossiers off-market.",
        ],
      },
      {
        heading: "Notre méthode",
        paragraphs: [
          "Sourcing relationnel, due diligence opérationnelle terrain, structuration club-deal et pilotage post-acquisition : une chaîne intégrée portée par une équipe 100% opérationnelle.",
        ],
      },
    ],
  },
] as const;

export const INSIGHTS_BY_SLUG = Object.fromEntries(
  INSIGHT_ARTICLES.map((article) => [article.slug, article]),
) as Record<string, InsightArticle>;
