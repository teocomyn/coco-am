/**
 * Chiffres confidentiels — à compléter par François.
 *
 * Tant que `placeholder: true`, le site affiche [X], [X%], [X Md€], etc.
 * Pour publier un chiffre : renseigner `value`, ajuster `suffix` si besoin,
 * puis passer `placeholder: false`.
 */

export type KeyFigure = {
  value: number;
  suffix?: string;
  label: string;
  placeholder?: boolean;
};

export type DealPerformance = {
  tri: string | null;
  multiple: string | null;
  dates: string | null;
};

export const PLACEHOLDER_LABEL = "[À COMPLÉTER]";

export const NAV_LINKS = [
  { label: "Méthode", href: "#methode" },
  { label: "Équipe", href: "#equipe" },
  { label: "Portefeuille", href: "#portefeuille" },
  { label: "Track record", href: "#track-record" },
  { label: "Opportunités", href: "#opportunites" },
  { label: "Contact", href: "/contact" },
] as const;

/** Hero — bande de chiffres-clés */
export const HERO_STATS: readonly KeyFigure[] = [
  {
    value: 0,
    suffix: "",
    label: "actifs au portefeuille",
    placeholder: true,
  },
  {
    value: 0,
    suffix: "",
    label: "club-deals structurés",
    placeholder: true,
  },
  {
    value: 0,
    suffix: " Md€",
    label: "d'encours d'origine (Rhétorès)",
    placeholder: true,
  },
  {
    value: 0,
    suffix: "",
    label: "ans d'expérience hôtelière",
    placeholder: true,
  },
];

export const HERO_CONTENT = {
  subtitle:
    "COCOAM source, structure, gère et préside des club-deals hôteliers. Une équipe de co-investisseurs 100% opérationnels, alignés avec leurs partenaires sur chaque projet.",
  badgeText: "SOURCER · STRUCTURER · GÉRER · PRÉSIDER · ",
} as const;

export const HERO_HEADLINE = [
  { text: "Investir", tone: "accent" as const, align: "start" as const },
  { text: "dans l'hôtellerie,", tone: "primary" as const, align: "center" as const },
  {
    text: "aux côtés de ceux qui l'exploitent.",
    tone: "primary" as const,
    align: "end" as const,
  },
] as const;

export const HERO_FLOATING_CARDS = [
  {
    title: "La Résidence du Berry",
    location: "Versailles",
    badge: "Portefeuille",
    image:
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=600&q=80",
    href: "#portefeuille",
    side: "left" as const,
    rotation: -5,
  },
  {
    title: "Le Rupella",
    location: "La Rochelle",
    badge: "Été 2026",
    image: "/images/projects/le-rupella/card.webp",
    href: "/projets/le-rupella",
    side: "right" as const,
    rotation: 5,
  },
] as const;

export const METHOD_SECTION = {
  title: "Sourcer. Structurer. Gérer. Présider.",
  description:
    "Nous intervenons sur toute la chaîne de valeur d'un club-deal hôtelier.",
} as const;

export const CONVICTION = {
  eyebrow: "Notre conviction",
  text: "Nous construisons des projets hôteliers singuliers, créateurs de valeur, avec des femmes et des hommes à forte valeur ajoutée.",
} as const;

export const VISION_CARDS = [
  {
    title: "Des projets uniques",
    description:
      "Offrir une expérience d'investissement singulière à travers des projets innovants et différenciants.",
  },
  {
    title: "De la valeur, de la rentabilité",
    description:
      "Assurer la création de valeur et la rentabilité de chaque investissement.",
  },
  {
    title: "Les bonnes personnes",
    description:
      "Associer des talents à forte valeur ajoutée et mobiliser les financements nécessaires.",
  },
  {
    title: "De la sélectivité",
    description:
      "Être exigeant dans le choix de nos projets, sans crainte de renoncer.",
  },
] as const;

export const METHOD_STEPS = [
  {
    number: "01",
    title: "Sourcer",
    headline: "Des actifs off-market",
    description: "Détection opportuniste à fort potentiel hôtelier.",
    detail:
      "Détecter des actifs hôteliers à fort potentiel, souvent en off-market et de manière opportuniste.",
  },
  {
    number: "02",
    title: "Structurer",
    headline: "Le club-deal sécurisé",
    description: "Montage juridique, financier et co-investisseurs réunis.",
    detail:
      "Monter le club-deal, sécuriser le montage juridique et financier, réunir les co-investisseurs.",
  },
  {
    number: "03",
    title: "Gérer",
    headline: "Pilotage opérationnel",
    description: "Asset management et exploitation au quotidien.",
    detail:
      "Piloter l'exploitation et l'asset management au quotidien, aux côtés des équipes opérationnelles.",
  },
  {
    number: "04",
    title: "Présider",
    headline: "Gouvernance alignée",
    description: "Actionnariat engagé aux côtés des équipes opérationnelles.",
    detail:
      "Porter la gouvernance du club-deal en tant qu'actionnaire engagé et aligné.",
  },
] as const;

export type TeamMember = {
  name: string;
  role: string;
  photo: string;
  tier: "lead" | "member";
  /** Couleur de fond si la photo n'est pas encore disponible */
  fallbackTone: "warm" | "sky";
  /** Ajustement du cadrage photo */
  photoPosition?: string;
  linkedin?: string | null;
};

export const TEAM_SECTION = {
  eyebrow: "Équipe",
  title: "Une équipe de co-investisseurs 100% opérationnels",
  description:
    "Nous investissons notre temps, notre expertise et notre capital dans chaque projet. Des opérationnels engagés aux côtés de nos co-investisseurs.",
} as const;

export const TEAM_MEMBERS: readonly TeamMember[] = [
  {
    name: "François Comyn",
    role: "Stratégie · Levées de fonds · Sourcing",
    photo: "/images/team/francois-comyn.webp",
    tier: "lead",
    fallbackTone: "warm",
    photoPosition: "center 12%",
    linkedin: null,
  },
  {
    name: "Élise Comyn",
    role: "Asset Management · Sécurisation juridique et financière",
    photo: "/images/team/elise-comyn.webp",
    tier: "lead",
    fallbackTone: "sky",
    photoPosition: "center 12%",
    linkedin: null,
  },
  {
    name: "Sarah Aussant",
    role: "Pilotage opérationnel · Supervision des établissements",
    photo: "/images/team/sarah-aussant.webp",
    tier: "member",
    fallbackTone: "sky",
    photoPosition: "center 10%",
    linkedin: null,
  },
  {
    name: "Violette Duquesne",
    role: "Marque · Communication · Marketing · E-Réputation",
    photo: "/images/team/violette-duquesne.webp",
    tier: "member",
    fallbackTone: "sky",
    photoPosition: "center 12%",
    linkedin: null,
  },
  {
    name: "Ines Manamperi",
    role: "Commercial · Revenue · Distribution",
    photo: "/images/team/ines-manamperi.webp",
    tier: "member",
    fallbackTone: "sky",
    photoPosition: "center 10%",
    linkedin: null,
  },
];

export const TEAM_LEADERS = TEAM_MEMBERS.filter((member) => member.tier === "lead");
export const TEAM_CORE = TEAM_MEMBERS.filter((member) => member.tier === "member");

export const PORTFOLIO_ASSETS = [
  {
    name: "Hôtel d'Angleterre",
    city: "Versailles",
    status: "100% Propriétaire",
    kpis: PLACEHOLDER_LABEL,
  },
  {
    name: "Hôtel du Jeu de Paume & Séminaire",
    city: "Versailles",
    status: "100% Propriétaire",
    kpis: PLACEHOLDER_LABEL,
  },
  {
    name: "Les Apparts de l'Oncle Louis",
    city: "Versailles",
    status: "Gestionnaire",
    kpis: PLACEHOLDER_LABEL,
  },
  {
    name: "Hôtel La Résidence du Berry",
    city: "Versailles",
    status: "Présidence du club-deal, actionnaire & co-gestionnaire",
    kpis: PLACEHOLDER_LABEL,
  },
  {
    name: "Appart'Hôtel Kitsungi",
    city: "Nice St Philippe",
    status: "Actionnaire du club-deal & asset management",
    kpis: PLACEHOLDER_LABEL,
  },
] as const;

export type PortfolioShowcaseItem = {
  id: string;
  name: string;
  subtitle: string;
  image: string;
  logo?: string | null;
  logoClassName?: string;
  category: "portefeuille" | "pipe";
  href?: string | null;
  badge?: string | null;
};

export const PROJECT_STACK_SECTION = {
  eyebrow: "Portefeuille & pipe",
  title: "Nos projets hôteliers",
  description:
    "De Versailles à la Côte d'Azur, en passant par La Rochelle et le lac d'Annecy — parcourez l'ensemble de nos opérations.",
} as const;

export const PORTFOLIO_SHOWCASE: readonly PortfolioShowcaseItem[] = [
  {
    id: "jo-and-joe",
    name: "Jo&Joe",
    subtitle: "Auberge de Jeunesse de la marque Accor",
    image: "/images/portfolio/jo-and-joe.webp",
    logo: "/images/portfolio/logos/jo-and-joe.png",
    logoClassName: "h-14 w-14",
    category: "portefeuille",
  },
  {
    id: "hotel-boronali",
    name: "Hôtel Boronali",
    subtitle: "Paris Montmartre",
    image: "/images/portfolio/hotel-boronali.webp",
    logo: "/images/portfolio/logos/hotel-boronali.png",
    logoClassName: "h-16 max-w-[180px]",
    category: "portefeuille",
  },
  {
    id: "residence-du-berry",
    name: "Hôtel La Résidence du Berry",
    subtitle: "Versailles",
    image: "/images/portfolio/residence-du-berry.webp",
    logo: "/images/portfolio/logos/residence-du-berry.png",
    logoClassName: "h-20 w-20",
    category: "portefeuille",
  },
  {
    id: "kintsugi",
    name: "Appart'Hôtel Kitsungi",
    subtitle: "Nice St Philippe",
    image: "/images/portfolio/kitsungi.webp",
    logo: null,
    category: "portefeuille",
  },
  {
    id: "le-rupella",
    name: "Le Rupella",
    subtitle: "La Rochelle · Hôtel-restaurant-bar",
    image: "/images/portfolio/le-rupella-exterior.webp",
    logo: null,
    category: "pipe",
    badge: "Été 2026",
    href: "/projets/le-rupella",
  },
  {
    id: "hotel-sportif",
    name: "Hôtel Sportif",
    subtitle: "St Jorioz · Lac d'Annecy",
    image: "/images/projects/hotel-sportif-st-jorioz/hero.webp",
    logo: null,
    category: "pipe",
    badge: "Automne 2026",
    href: "/projets/hotel-sportif-st-jorioz",
  },
];

export const PROJECT_STACK = PORTFOLIO_SHOWCASE.map((project) => ({
  id: project.id,
  title: project.name,
  description: project.subtitle,
  imageSrc: project.image,
  href: project.href ?? undefined,
  tag: project.badge ?? undefined,
}));

export type GlobeMarker = {
  id: string;
  location: [number, number];
  text: string;
  color: string;
  rotate: number;
  type: "portefeuille" | "pipe" | "partenaire";
  href?: string;
};

/** Marqueurs globe — lat/lng des investissements COCOAM */
export const GLOBE_MARKERS: readonly GlobeMarker[] = [
  {
    id: "versailles",
    location: [48.8014, 2.1301],
    text: "Versailles · 4 actifs",
    color: "#A31920",
    rotate: -3,
    type: "portefeuille",
  },
  {
    id: "nice",
    location: [43.7102, 7.262],
    text: "Nice · Kitsungi",
    color: "#A31920",
    rotate: 4,
    type: "portefeuille",
  },
  {
    id: "la-rochelle",
    location: [46.1591, -1.152],
    text: "La Rochelle · Rupella",
    color: "#1A1A1A",
    rotate: -5,
    type: "pipe",
    href: "/projets/le-rupella",
  },
  {
    id: "st-jorioz",
    location: [45.8992, 6.1574],
    text: "Annecy · Hôtel Sportif",
    color: "#1A1A1A",
    rotate: 3,
    type: "pipe",
    href: "/projets/hotel-sportif-st-jorioz",
  },
  {
    id: "st-malo",
    location: [48.6493, -2.0257],
    text: "St Malo · Partenaire",
    color: "#8a151b",
    rotate: -2,
    type: "partenaire",
  },
  {
    id: "paris",
    location: [48.8867, 2.3431],
    text: "Paris · Track record",
    color: "#A31920",
    rotate: 5,
    type: "portefeuille",
  },
];

export const PARTNERS = [{ name: "Le Croiseur Ginette", city: "St Malo" }] as const;

const dealMetricsPlaceholder: DealPerformance = {
  tri: null,
  multiple: null,
  dates: null,
};

/** Track record — opérations avec TRI, multiple et dates */
export const TRACK_RECORD_DEALS = [
  {
    name: "Hôtel La Résidence du Berry",
    city: "Versailles",
    performance: { ...dealMetricsPlaceholder },
  },
  {
    name: "Jo&Joe",
    city: "Auberge de jeunesse Accor",
    performance: { ...dealMetricsPlaceholder },
  },
  {
    name: "Hôtel Boronali",
    city: "Paris Montmartre",
    performance: { ...dealMetricsPlaceholder },
  },
  {
    name: "Appart'Hôtel Kitsungi",
    city: "Nice St Philippe",
    performance: { ...dealMetricsPlaceholder },
  },
] as const;

/** Track record — chiffres agrégés */
export const TRACK_RECORD_STATS: readonly KeyFigure[] = [
  {
    value: 0,
    suffix: " Md€",
    label: "d'actifs adossés",
    placeholder: true,
  },
  {
    value: 0,
    suffix: "",
    label: "club-deals structurés",
    placeholder: true,
  },
  {
    value: 0,
    suffix: "%",
    label: "de TRI moyen réalisé",
    placeholder: true,
  },
  {
    value: 0,
    suffix: "",
    label: "co-investisseurs accompagnés",
    placeholder: true,
  },
];

export function formatDealPerformance(performance: DealPerformance): string {
  const { tri, multiple, dates } = performance;

  if (tri && multiple && dates) {
    return `TRI ${tri} · Multiple ${multiple} · ${dates}`;
  }

  return `TRI / multiple / dates : ${PLACEHOLDER_LABEL}`;
}

export const OPPORTUNITIES = [
  {
    name: "LE RUPELLA",
    city: "La Rochelle",
    badge: "Été 2026",
    description:
      "Rachat opportuniste, séparé, du fonds de commerce et des murs, pour une rénovation complète en 3 étoiles avec bar à huîtres. Un hôtel comme on en voit plus, à réinventer à 100%.",
    partners: null,
    href: "/projets/le-rupella",
    image: "/images/projects/le-rupella/hero.webp",
  },
  {
    name: "HÔTEL SPORTIF",
    city: "St Jorioz",
    badge: "Automne 2026",
    description:
      "Extension de 35 chambres d'un hôtel-restaurant existant, institution locale, au pied des montagnes et à 200 mètres de la plage de St Jorioz, au bord du lac d'Annecy. Élaboration d'un concept sportif.",
    partners: [
      "Guillaume Henry (Directeur du Bon Wagon, expert du milieu sportif local)",
      "Kilian Bron (cycliste professionnel annécien)",
    ],
    href: "/projets/hotel-sportif-st-jorioz",
    image: "/images/projects/hotel-sportif-st-jorioz/hero.webp",
  },
] as const;

export const LE_RUPELLA_PROJECT = {
  slug: "le-rupella",
  name: "Le Rupella",
  subtitle: "La Rochelle · Hôtel-restaurant-bar",
  badge: "Été 2026",
  status: "Pipe — club-deal en structuration",
  venue: "Le Rupella — centre historique",
  tagline:
    "Rachat opportuniste, séparé, du fonds de commerce et des murs, pour une rénovation complète en 3 étoiles avec bar à huîtres.",
  intro:
    "Un hôtel comme on en voit plus, à réinventer à 100%. COCOAM structure une opération off-market au cœur de La Rochelle : séparation du fonds de commerce et des murs, repositionnement premium 3 étoiles et création d'un bar à huîtres ancré dans l'identité atlantique du port.",
  highlights: [
    { label: "Opération", value: "Off-market" },
    { label: "Actif", value: "Fonds + murs" },
    { label: "Horizon", value: "Été 2026" },
    { label: "Concept", value: "3★ + bar à huîtres" },
  ],
  pillars: [
    {
      title: "Un rachat opportuniste et séparé",
      description:
        "Acquisition structurée du fonds de commerce et des murs en off-market — une rareté sur un marché où les actifs combinés se transactent rarement de façon dissociée.",
    },
    {
      title: "Une rénovation intégrale",
      description:
        "Reprogrammation complète de l'établissement en hôtel 3 étoiles : chambres, espaces communs, identité visuelle et expérience client repensées de zéro pour un positionnement contemporain.",
    },
    {
      title: "Un bar à huîtres signature",
      description:
        "Création d'un bar à huîtres au cœur du concept — ancré dans la culture gastronomique charentaise-maritime, moteur de fréquentation et différenciation face à l'offre hôtelière standardisée.",
    },
    {
      title: "La Rochelle, territoire d'exception",
      description:
        "Un emplacement stratégique sur l'Atlantique : flux touristique, clientèle affaires et événementiel, dans une ville portuaire à forte identité et à l'attractivité croissante.",
    },
  ],
  program: [
    "Séparation et acquisition du fonds de commerce et des murs",
    "Rénovation architecturale et technique intégrale",
    "Repositionnement hôtel 3 étoiles",
    "Conception et lancement du bar à huîtres",
    "Structuration du club-deal COCOAM",
  ],
  images: {
    hero: "/images/projects/le-rupella/hero.webp",
    gallery: [
      {
        src: "/images/portfolio/le-rupella-exterior.webp",
        alt: "Façade du Rupella — La Rochelle",
      },
      {
        src: "/images/portfolio/le-rupella-interior.webp",
        alt: "Intérieur du Rupella — espaces à réinventer",
      },
      {
        src: "/images/projects/le-rupella/card.webp",
        alt: "Le Rupella — vue du projet",
      },
    ],
    layers: [
      "/images/projects/le-rupella/hero.webp",
      "/images/portfolio/le-rupella-exterior.webp",
      "/images/portfolio/le-rupella-interior.webp",
    ],
  },
  location: {
    address: "La Rochelle, Charente-Maritime",
    region: "Côte Atlantique · Vieux-Port",
    mapsUrl: "https://www.google.com/maps/search/Le+Rupella+La+Rochelle/@46.1591,-1.152,15z",
    coordinates: [46.1591, -1.152] as const,
  },
} as const;

export const HOTEL_SPORTIF_PROJECT = {
  slug: "hotel-sportif-st-jorioz",
  name: "Hôtel Sportif",
  subtitle: "St Jorioz · Lac d'Annecy",
  badge: "Automne 2026",
  status: "Pipe — club-deal en structuration",
  venue: "Hôtel - Restaurant - Bar Les Tilleuls",
  tagline:
    "Extension et repositionnement d'une institution locale en hôtel-restaurant sportif, au pied du Semnoz et à deux pas du lac.",
  intro:
    "COCOAM structure un club-deal autour de l'extension de 35 chambres d'un hôtel-restaurant emblématique de Saint-Jorioz. Un actif rare sur la rive ouest du lac d'Annecy, adossé à une clientèle locale fidèle et à un territoire outdoor d'exception.",
  highlights: [
    { label: "Extension", value: "+35 chambres" },
    { label: "Emplacement", value: "200 m du lac" },
    { label: "Horizon", value: "Automne 2026" },
    { label: "Concept", value: "Hôtel sportif" },
  ],
  pillars: [
    {
      title: "Un emplacement rare",
      description:
        "Saint-Jorioz, entre lac et montagne : à 200 mètres de la plage, au pied du Semnoz et au cœur des itinéraires cyclables et outdoor qui font la renommée du bassin annécien.",
    },
    {
      title: "Une institution locale",
      description:
        "Reprise et extension d'un hôtel-restaurant-bar existant, Les Tilleuls, avec une clientèle ancrée et une notoriété établie sur la rive ouest du lac.",
    },
    {
      title: "Un concept sportif différenciant",
      description:
        "Repositionnement premium autour du sport et du lifestyle outdoor : hébergement, restauration et services pensés pour les voyageurs actifs et les séjours sportifs.",
    },
  ],
  partners: [
    "Guillaume Henry — Directeur du Bon Wagon, expert du milieu sportif local",
    "Kilian Bron — Cycliste professionnel annécien",
  ],
  images: {
    hero: "/images/projects/hotel-sportif-st-jorioz/hero.webp",
    gallery: [
      {
        src: "/images/projects/hotel-sportif-st-jorioz/facade-montagne.webp",
        alt: "Façade de l'Hôtel Sportif avec vue sur les montagnes",
      },
      {
        src: "/images/projects/hotel-sportif-st-jorioz/terrasse.webp",
        alt: "Terrasse restaurant de l'Hôtel Sportif",
      },
      {
        src: "/images/projects/hotel-sportif-st-jorioz/hero.webp",
        alt: "Vue d'ensemble du projet Hôtel Sportif St Jorioz",
      },
    ],
    map: "/images/projects/hotel-sportif-st-jorioz/localisation.webp",
  },
  location: {
    address: "Saint-Jorioz, 74410",
    lake: "Lac d'Annecy — rive ouest",
    mapsUrl:
      "https://www.google.com/maps/search/H%C3%B4tel+Les+Tilleuls+Saint-Jorioz/@45.8667,6.1574,15z",
    coordinates: [45.8667, 6.1574] as const,
  },
} as const;

export const CONTACT_TYPES = [
  "Investisseur",
  "Family office",
  "Apporteur d'affaires",
  "Autre",
] as const;

export const CONTACT_PAGE = {
  eyebrow: "Contact",
  title: "Construisons la prochaine opération ensemble",
  description:
    "Investisseur, family office ou apporteur d'affaires — l'équipe COCOAM vous répond personnellement pour échanger sur un co-investissement ou un actif hôtelier.",
  email: "contact@cocoam.fr",
  responseTime: "Réponse sous 48h ouvrées",
  reasons: [
    {
      title: "Co-investir sur une opération",
      description:
        "Accédez à nos club-deals hôteliers en cours ou à venir, avec une équipe 100% alignée et opérationnelle.",
    },
    {
      title: "Présenter un actif",
      description:
        "Vous détenez ou connaissez un actif hôtelier à fort potentiel ? Parlons-en en toute confidentialité.",
    },
    {
      title: "Rencontrer l'équipe",
      description:
        "Échange direct avec les fondateurs et l'équipe COCOAM — sans intermédiaire, sans processus lourd.",
    },
  ],
} as const;

export const COMPLIANCE_DISCLAIMER =
  "Ce site présente l'activité de COCOAM à titre informatif et ne constitue pas une offre au public de titres financiers ni un conseil en investissement.";

export const RISK_WARNING =
  "Tout investissement comporte un risque de perte en capital et d'illiquidité.";
