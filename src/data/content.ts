/**
 * Chiffres confidentiels, à compléter par François.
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
  confidential?: boolean;
};

export type ProjectDetail = {
  slug: string;
  name: string;
  subtitle: string;
  badge: string;
  status: string;
  venue: string;
  tagline: string;
  intro: string;
  highlights: readonly { label: string; value: string }[];
  pillars: readonly { title: string; description: string }[];
  timeline?: readonly string[];
  program?: readonly string[];
  partners?: readonly string[];
  images: {
    hero: string;
    gallery: readonly { src: string; alt: string }[];
    layers?: readonly string[];
    map?: string;
  };
  location: {
    address: string;
    region: string;
    lake?: string;
    mapsUrl: string;
    coordinates: readonly [number, number];
  };
};

export const PLACEHOLDER_LABEL = "[À COMPLÉTER]";
export const CONFIDENTIAL_METRICS_LABEL = "Performance disponible sur demande";

export const CTA_LABEL = "Échanger sur un co-investissement";

export const SITE_CONTACT = {
  email: "contact@cocoam.fr",
  phone: "+33 1 83 64 00 00",
  phoneDisplay: "+33 1 83 64 00 00",
  addressLine1: "COCOAM · Cocobiches",
  addressLine2: "75008 Paris, France",
  linkedinOrg: "https://www.linkedin.com/company/cocoam",
} as const;

export const LEGAL_INFO = {
  companyName: "COCOAM",
  legalForm: "Société par actions simplifiée (SAS)",
  parentGroup: "Cocobiches",
  capital: "Capital social · voir Kbis",
  rcs: "RCS Paris · en cours de mise à jour",
  publisher: "François Comyn",
  hosting: "Vercel Inc. · 440 N Barranca Ave #4133, Covina, CA 91723, USA",
  regulatory:
    "Véhicule d'investissement hôtelier. Informations réglementaires (ORIAS / AMF) disponibles sur demande auprès de l'équipe.",
} as const;

export const NAV_LINKS = [
  { label: "Track record", href: "#track-record" },
  { label: "Portefeuille", href: "#portefeuille" },
  { label: "Méthode", href: "#methode" },
  { label: "Équipe", href: "#equipe" },
  { label: "Opportunités", href: "#opportunites" },
  { label: "Contact", href: "/contact" },
] as const;

/** Hero, bande de chiffres-clés */
export const HERO_STATS: readonly KeyFigure[] = [
  { value: 4, suffix: "", label: "actifs au portefeuille", placeholder: false },
  { value: 4, suffix: "", label: "club-deals structurés", placeholder: false },
  { value: 3, suffix: " Md€", label: "d'encours d'origine (Rhétorès)", placeholder: false },
  { value: 15, suffix: "+", label: "ans d'expérience hôtelière", placeholder: false },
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
    image: "/images/portfolio/residence-du-berry.webp",
    href: "/projets/residence-du-berry",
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
    "De la piste confidentielle à la gouvernance du deal, une équipe qui connaît l'hôtellerie de l'intérieur, et y investit.",
} as const;

export const CONVICTION = {
  eyebrow: "Notre conviction",
  text: "Nous créons des adresses hôtelières qui ont une âme, et nous les portons, main dans la main, avec des investisseurs et des opérationnels d'exception.",
  kicker: "Lieux singuliers · Valeur durable · Talents engagés",
} as const;

export const METHOD_APPROACH = {
  eyebrow: "Notre approche",
  teamLine: "Quatre co-investisseurs opérationnels, capital et expertise au même endroit.",
  items: [
    {
      label: "Off-market",
      note: "Les adresses que personne n'a encore vues.",
    },
    {
      label: "Club-deals",
      note: "Investir ensemble, avancer ensemble.",
      highlight: true,
    },
    {
      label: "100% opérationnels",
      note: "Skin in the game, sur chaque opération.",
    },
  ],
} as const;

export const VISION_CARDS = [
  {
    title: "Des lieux qui marquent",
    description:
      "Des hôtels avec une identité forte, pas des copies. Des adresses dont on se souvient.",
  },
  {
    title: "Créer de la valeur durable",
    description:
      "Performance et patrimoine : chaque euro investi doit raconter une histoire rentable.",
  },
  {
    title: "Les talents avant tout",
    description:
      "Les bonnes personnes font les bons hôtels. Nous les identifions, les réunissons, les finançons.",
  },
  {
    title: "La qualité, sans compromis",
    description:
      "Peu de deals, bien choisis. Nous préférons renoncer que diluer notre exigence.",
  },
] as const;

export const METHOD_STEPS = [
  {
    number: "01",
    title: "Sourcer",
    headline: "Les perles rares",
    description: "Repérer les actifs que personne ne voit encore, là où le potentiel dépasse le prix.",
    detail:
      "Filier les adresses off-market à fort potentiel, là où l'emplacement, le bâtiment ou le repositionnement peuvent tout changer.",
    caption: "Versailles · 4 actifs au portefeuille",
  },
  {
    number: "02",
    title: "Structurer",
    headline: "Un deal bien monté",
    description: "Club-deal, juridique, finance, tout est pensé pour durer et protéger.",
    detail:
      "Monter le club-deal, sécuriser le montage juridique et financier, réunir les co-investisseurs alignés.",
    caption: "Versailles · 4 actifs au portefeuille",
  },
  {
    number: "03",
    title: "Gérer",
    headline: "Sur le terrain",
    description: "Exploitation, asset management, un bel actif se gagne au quotidien.",
    detail:
      "Piloter l'exploitation aux côtés des équipes sur place, Alpes, Atlantique, Île-de-France.",
    caption: "Alpes · Atlantique · Île-de-France",
  },
  {
    number: "04",
    title: "Présider",
    headline: "Alignés jusqu'au bout",
    description: "Actionnaires opérationnels, gouvernance directe, intérêts partagés.",
    detail:
      "Porter la gouvernance du club-deal en tant qu'actionnaire engagé, pas depuis un bureau parisien.",
    caption: null,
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
    "De Versailles à la Côte d'Azur, en passant par La Rochelle et le lac d'Annecy, parcourez l'ensemble de nos opérations.",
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
    href: "/projets/jo-and-joe",
  },
  {
    id: "hotel-boronali",
    name: "Hôtel Boronali",
    subtitle: "Paris Montmartre",
    image: "/images/portfolio/hotel-boronali.webp",
    logo: "/images/portfolio/logos/hotel-boronali.png",
    logoClassName: "h-16 max-w-[180px]",
    category: "portefeuille",
    href: "/projets/hotel-boronali",
  },
  {
    id: "residence-du-berry",
    name: "Hôtel La Résidence du Berry",
    subtitle: "Versailles",
    image: "/images/portfolio/residence-du-berry.webp",
    logo: "/images/portfolio/logos/residence-du-berry.png",
    logoClassName: "h-20 w-20",
    category: "portefeuille",
    href: "/projets/residence-du-berry",
  },
  {
    id: "kintsugi",
    name: "Appart'Hôtel Kitsungi",
    subtitle: "Nice St Philippe",
    image: "/images/portfolio/kitsungi.webp",
    logo: null,
    category: "portefeuille",
    href: "/projets/kitsungi",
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

/** Marqueurs globe, lat/lng des investissements COCOAM */
export const GLOBE_MARKERS: readonly GlobeMarker[] = [
  {
    id: "versailles",
    location: [48.8014, 2.1301],
    text: "Versailles · 4 actifs",
    color: "#A31920",
    rotate: -3,
    type: "portefeuille",
    href: "/projets/residence-du-berry",
  },
  {
    id: "nice",
    location: [43.7102, 7.262],
    text: "Nice · Kitsungi",
    color: "#A31920",
    rotate: 4,
    type: "portefeuille",
    href: "/projets/kitsungi",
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
    href: "/projets/hotel-boronali",
  },
];

const dealMetricsPlaceholder: DealPerformance = {
  tri: null,
  multiple: null,
  dates: null,
  confidential: true,
};

/** Track record, opérations avec TRI, multiple et dates */
export const TRACK_RECORD_DEALS = [
  {
    name: "Hôtel La Résidence du Berry",
    city: "Versailles",
    href: "/projets/residence-du-berry",
    performance: { ...dealMetricsPlaceholder },
  },
  {
    name: "Jo&Joe",
    city: "Auberge de jeunesse Accor",
    href: "/projets/jo-and-joe",
    performance: { ...dealMetricsPlaceholder },
  },
  {
    name: "Hôtel Boronali",
    city: "Paris Montmartre",
    href: "/projets/hotel-boronali",
    performance: { ...dealMetricsPlaceholder },
  },
  {
    name: "Appart'Hôtel Kitsungi",
    city: "Nice St Philippe",
    href: "/projets/kitsungi",
    performance: { ...dealMetricsPlaceholder },
  },
] as const;

/** Track record, chiffres agrégés */
export const TRACK_RECORD_STATS: readonly KeyFigure[] = [
  { value: 4, suffix: "", label: "opérations au portefeuille", placeholder: false },
  { value: 4, suffix: "", label: "club-deals structurés", placeholder: false },
  { value: 3, suffix: " Md€", label: "encours Rhétorès (origine)", placeholder: false },
  { value: 6, suffix: "", label: "villes couvertes en France", placeholder: false },
];

export function formatDealPerformance(performance: DealPerformance): string {
  if (performance.confidential) {
    return CONFIDENTIAL_METRICS_LABEL;
  }

  const { tri, multiple, dates } = performance;

  if (tri && multiple && dates) {
    return `TRI ${tri} · Multiple ${multiple} · ${dates}`;
  }

  return CONFIDENTIAL_METRICS_LABEL;
}

export const INVESTOR_FAQ = [
  {
    question: "Quel est le ticket d'entrée typique ?",
    answer:
      "Variable selon l'opération et la structure du club-deal. Nous adaptons le montage aux profils family office, investisseurs privés et apporteurs alignés.",
  },
  {
    question: "Quelle durée d'investissement viser ?",
    answer:
      "Horizon généralement de 4 à 7 ans selon la thèse de repositionnement, le calendrier travaux et la stratégie de sortie.",
  },
  {
    question: "Quelle structure juridique utilisez-vous ?",
    answer:
      "Club-deals ad hoc (holding, SCI, SAS selon les cas), avec documentation juridique et pacte d'actionnaires adaptés à chaque opération.",
  },
  {
    question: "Quel reporting pour les co-investisseurs ?",
    answer:
      "Reporting trimestriel : KPIs opérationnels, avancement travaux, situation financière et points de gouvernance.",
  },
] as const;

export const TESTIMONIALS = [
  {
    quote:
      "Une équipe qui parle hôtellerie et investissement avec la même langue. Alignement réel, pas de couche intermédiaire.",
    author: "Co-investisseur privé",
    role: "Family office · Paris",
  },
  {
    quote:
      "Process clair, accès au terrain, visibilité sur les décisions. Exactement ce que l'on attend d'un club-deal hôtelier.",
    author: "Partenaire historique",
    role: "Réseau Rhétorès Finance",
  },
] as const;

export const CONTACT_SOURCES = [
  "Recommandation",
  "LinkedIn",
  "Événement / conférence",
  "Presse / web",
  "Autre",
] as const;

export const INVESTMENT_AMOUNTS = [
  "Moins de 250 k€",
  "250 k€ – 1 M€",
  "1 M€ – 5 M€",
  "Plus de 5 M€",
  "À définir",
] as const;

export const INVESTMENT_HORIZONS = [
  "Moins de 3 ans",
  "3 – 5 ans",
  "5 – 7 ans",
  "Plus de 7 ans",
  "Flexible",
] as const;

export const PARTNERS = [
  { name: "Le Croiseur Ginette", city: "St Malo", logo: "/images/partners/croiseur-ginette.svg" },
] as const;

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
  status: "Pipe · club-deal en structuration",
  venue: "Le Rupella · centre historique",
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
        "Acquisition structurée du fonds de commerce et des murs en off-market, une rareté sur un marché où les actifs combinés se transactent rarement de façon dissociée.",
    },
    {
      title: "Une rénovation intégrale",
      description:
        "Reprogrammation complète de l'établissement en hôtel 3 étoiles : chambres, espaces communs, identité visuelle et expérience client repensées de zéro pour un positionnement contemporain.",
    },
    {
      title: "Un bar à huîtres signature",
      description:
        "Création d'un bar à huîtres au cœur du concept, ancré dans la culture gastronomique charentaise-maritime, moteur de fréquentation et différenciation face à l'offre hôtelière standardisée.",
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
        alt: "Façade du Rupella · La Rochelle",
      },
      {
        src: "/images/portfolio/le-rupella-interior.webp",
        alt: "Intérieur du Rupella · espaces à réinventer",
      },
      {
        src: "/images/projects/le-rupella/card.webp",
        alt: "Le Rupella · vue du projet",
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
  status: "Pipe · club-deal en structuration",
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
    "Guillaume Henry, Directeur du Bon Wagon, expert du milieu sportif local",
    "Kilian Bron, Cycliste professionnel annécien",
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
    lake: "Lac d'Annecy · rive ouest",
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
    "Investisseur, family office ou apporteur d'affaires, l'équipe COCOAM vous répond personnellement pour échanger sur un co-investissement ou un actif hôtelier.",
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
        "Échange direct avec les fondateurs et l'équipe COCOAM, sans intermédiaire, sans processus lourd.",
    },
  ],
} as const;

export const COMPLIANCE_DISCLAIMER =
  "Ce site présente l'activité de COCOAM à titre informatif et ne constitue pas une offre au public de titres financiers ni un conseil en investissement.";

export const RISK_WARNING =
  "Tout investissement comporte un risque de perte en capital et d'illiquidité.";
