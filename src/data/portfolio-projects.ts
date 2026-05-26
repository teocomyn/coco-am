import type { ProjectDetail } from "@/data/content";

export const PORTFOLIO_PROJECTS: readonly ProjectDetail[] = [
  {
    slug: "residence-du-berry",
    name: "Hôtel La Résidence du Berry",
    subtitle: "Versailles · Hôtel 4 étoiles",
    badge: "Portefeuille",
    status: "Actif · co-gestion",
    venue: "Quartier historique de Versailles",
    tagline: "Une adresse de charme au cœur de Versailles, adossée à une clientèle événementiel et tourisme d'affaires.",
    intro:
      "Actif emblématique du portefeuille COCOAM à Versailles : un hôtel 4 étoiles aux volumes classiques, repositionné avec une exigence opérationnelle constante. Présidence du club-deal et pilotage asset management assurés par l'équipe.",
    highlights: [
      { label: "Catégorie", value: "4 étoiles" },
      { label: "Ville", value: "Versailles" },
      { label: "Statut", value: "100% propriétaire" },
      { label: "Rôle COCOAM", value: "Présidence & AM" },
    ],
    pillars: [
      {
        title: "Emplacement stratégique",
        description:
          "À deux pas du château et des institutions, le Berry capte tourisme premium, événementiel et clientèle affaires parisienne.",
      },
      {
        title: "Thèse d'investissement",
        description:
          "Acquisition off-market d'un actif sous-exploité, repositionnement 4 étoiles et montée en gamme de l'expérience client.",
      },
      {
        title: "Création de valeur",
        description:
          "Travaux ciblés, optimisation du mix chambres et montée en RevPAR sur un marché tendu et défendable.",
      },
    ],
    timeline: [
      "Sourcing off-market et due diligence",
      "Structuration du club-deal et acquisition",
      "Repositionnement 4 étoiles",
      "Pilotage opérationnel en cours",
    ],
    images: {
      hero: "/images/portfolio/residence-du-berry.webp",
      gallery: [
        { src: "/images/portfolio/residence-du-berry.webp", alt: "Hôtel La Résidence du Berry · Versailles" },
        { src: "/images/bento/versailles.webp", alt: "Versailles · territoire" },
      ],
    },
    location: {
      address: "Versailles, Yvelines",
      region: "Île-de-France · Paris Ouest",
      mapsUrl: "https://www.google.com/maps/search/H%C3%B4tel+La+R%C3%A9sidence+du+Berry+Versailles",
      coordinates: [48.8014, 2.1301] as const,
    },
  },
  {
    slug: "jo-and-joe",
    name: "Jo&Joe",
    subtitle: "Auberge de jeunesse · marque Accor",
    badge: "Portefeuille",
    status: "Actif · co-investissement",
    venue: "Concept hôtelier lifestyle",
    tagline: "Une auberge de jeunesse nouvelle génération, portée par la marque Accor et adressée à une clientèle experience-driven.",
    intro:
      "Participation au capital d'un actif Jo&Joe, en co-investissement avec des partenaires alignés. Un format hybride entre hostel et hôtel, pensé pour les voyageurs en quête d'expériences collectives et de lieux vivants.",
    highlights: [
      { label: "Format", value: "Auberge premium" },
      { label: "Marque", value: "Accor" },
      { label: "Clientèle", value: "Leisure & groupes" },
      { label: "Approche", value: "Club-deal" },
    ],
    pillars: [
      {
        title: "Format différenciant",
        description:
          "Espaces communs généreux, programmation culturelle et bar central : un modèle économique adapté aux centres-villes dynamiques.",
      },
      {
        title: "Partenariat Accor",
        description:
          "Adossé à la force de frappe commerciale et à la notoriété d'une marque internationale en développement accéléré.",
      },
      {
        title: "Alignement COCOAM",
        description:
          "Co-investissement aux côtés d'opérationnels capables de piloter le format et la relation marque.",
      },
    ],
    timeline: [
      "Identification de l'opportunité via réseau Accor",
      "Montage du club-deal",
      "Closing et prise de participation",
      "Suivi asset management",
    ],
    images: {
      hero: "/images/portfolio/jo-and-joe.webp",
      gallery: [{ src: "/images/portfolio/jo-and-joe.webp", alt: "Jo&Joe · espace commun" }],
    },
    location: {
      address: "France",
      region: "Réseau Jo&Joe Accor",
      mapsUrl: "https://www.google.com/maps/search/Jo%26Joe+France",
      coordinates: [46.6034, 1.8883] as const,
    },
  },
  {
    slug: "hotel-boronali",
    name: "Hôtel Boronali",
    subtitle: "Paris · Montmartre",
    badge: "Portefeuille",
    status: "Actif · co-gestion",
    venue: "Quartier Montmartre",
    tagline: "Un boutique hôtel parisien au pied de Montmartre, adressé à une clientèle internationale en quête d'authenticité.",
    intro:
      "Actif parisien au caractère fort, dans l'un des quartiers les plus demandés de la capitale. COCOAM intervient en co-gestion et asset management pour maximiser la performance dans un marché parisien structurellement tendu.",
    highlights: [
      { label: "Ville", value: "Paris 18e" },
      { label: "Quartier", value: "Montmartre" },
      { label: "Segment", value: "Boutique hôtel" },
      { label: "Rôle", value: "Co-gestion" },
    ],
    pillars: [
      {
        title: "Micro-emplacement",
        description:
          "Montmartre concentre demande loisirs, week-ends et city-breaks toute l'année, avec une rareté foncière persistante.",
      },
      {
        title: "Repositionnement",
        description:
          "Travaux et remise à niveau pour aligner l'expérience client sur les attentes d'un hôtel parisien contemporain.",
      },
      {
        title: "Yield management",
        description:
          "Optimisation tarifaire et distribution digitale pour capter la demande internationale.",
      },
    ],
    timeline: [
      "Acquisition via club-deal",
      "Travaux de remise à niveau",
      "Repositionnement commercial",
      "Pilotage opérationnel",
    ],
    images: {
      hero: "/images/portfolio/hotel-boronali.webp",
      gallery: [{ src: "/images/portfolio/hotel-boronali.webp", alt: "Hôtel Boronali · Paris Montmartre" }],
    },
    location: {
      address: "Paris 18e, Montmartre",
      region: "Île-de-France",
      mapsUrl: "https://www.google.com/maps/search/H%C3%B4tel+Boronali+Paris",
      coordinates: [48.8867, 2.3431] as const,
    },
  },
  {
    slug: "kitsungi",
    name: "Appart'Hôtel Kitsungi",
    subtitle: "Nice · St Philippe",
    badge: "Portefeuille",
    status: "Actif · asset management",
    venue: "Nice St Philippe",
    tagline: "Un appart'hôtel sur la Côte d'Azur, positionné sur les séjours moyens durée et la clientèle premium.",
    intro:
      "Actif azuréen combinant flexibilité des appartements et services hôteliers. COCOAM pilote l'asset management et la performance dans un marché saisonnier à fort potentiel de repositionnement.",
    highlights: [
      { label: "Format", value: "Appart'hôtel" },
      { label: "Ville", value: "Nice" },
      { label: "Quartier", value: "St Philippe" },
      { label: "Segment", value: "Séjour moyen terme" },
    ],
    pillars: [
      {
        title: "Côte d'Azur",
        description:
          "Demande loisirs, congrès et résidentiel temporaire sur un territoire à forte attractivité toute l'année.",
      },
      {
        title: "Format résilient",
        description:
          "Les appart'hôtels captent clientèle corporate, digital nomads et séjours familiaux plus longs.",
      },
      {
        title: "Optimisation",
        description:
          "Revue du mix services, de la distribution et des partenariats locaux pour stabiliser l'occupation.",
      },
    ],
    timeline: [
      "Entrée au capital via club-deal",
      "Audit opérationnel et technique",
      "Plan de repositionnement",
      "Suivi asset management",
    ],
    images: {
      hero: "/images/projects/kitsungi/lounge-hero.webp",
      map: "/images/projects/kitsungi/lounge-hero.webp",
      gallery: [
        {
          src: "/images/projects/kitsungi/lounge-gallery.webp",
          alt: "Appart'Hôtel Kitsungi · espace lounge & petit-déjeuner · Nice St Philippe",
        },
      ],
    },
    location: {
      address: "Nice, St Philippe",
      region: "Côte d'Azur",
      mapsUrl: "https://www.google.com/maps/search/Kitsungi+Nice",
      coordinates: [43.7102, 7.262] as const,
    },
  },
];

export const PORTFOLIO_PROJECTS_BY_SLUG = Object.fromEntries(
  PORTFOLIO_PROJECTS.map((project) => [project.slug, project]),
) as Record<string, ProjectDetail>;
