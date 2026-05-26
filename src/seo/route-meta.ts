import { PORTFOLIO_PROJECTS } from "@/data/portfolio-projects";
import { DEFAULT_DESCRIPTION, DEFAULT_OG_IMAGE, DEFAULT_TITLE, SITE_URL } from "./constants";

export type RouteMeta = {
  path: string;
  title: string;
  description: string;
  image?: string;
  type?: "website" | "article";
};

export const HOME_META: RouteMeta = {
  path: "/",
  title: DEFAULT_TITLE,
  description: DEFAULT_DESCRIPTION,
  image: DEFAULT_OG_IMAGE,
};

const PROJECT_ROUTES: RouteMeta[] = [
  {
    path: "/projets/le-rupella",
    title: "Le Rupella · La Rochelle · COCOAM",
    description:
      "Club-deal hôtelier à La Rochelle : rénovation complète en 3 étoiles avec bar à huîtres. Opportunité pipe COCOAM.",
    image: `${SITE_URL}/images/projects/le-rupella/hero.webp`,
  },
  {
    path: "/projets/hotel-sportif-st-jorioz",
    title: "Hôtel Sportif St Jorioz · Annecy · COCOAM",
    description:
      "Club-deal hôtelier sportif au bord du lac d'Annecy. Repositionnement premium en montagne.",
    image: `${SITE_URL}/images/projects/hotel-sportif-st-jorioz/hero.webp`,
  },
  ...PORTFOLIO_PROJECTS.map((project) => ({
    path: `/projets/${project.slug}`,
    title: `${project.name} · COCOAM`,
    description: project.tagline,
    image: project.images.hero.startsWith("http")
      ? project.images.hero
      : `${SITE_URL}${project.images.hero}`,
  })),
];

export const INSIGHT_ROUTES: RouteMeta[] = [
  {
    path: "/insights",
    title: "Insights · Club-deals hôteliers · COCOAM",
    description:
      "Analyses et retours d'expérience sur l'investissement hôtelier, les club-deals et le sourcing off-market.",
    image: DEFAULT_OG_IMAGE,
  },
  {
    path: "/insights/comment-structurer-un-club-deal-hotelier",
    title: "Comment structurer un club-deal hôtelier · COCOAM Insights",
    description:
      "Ticket, gouvernance, holding, pacte d'actionnaires : les clés pour monter un club-deal hôtelier aligné.",
    image: DEFAULT_OG_IMAGE,
    type: "article",
  },
  {
    path: "/insights/off-market-hotellerie",
    title: "Off-market en hôtellerie · COCOAM Insights",
    description:
      "Pourquoi les meilleures opérations hôtelières ne passent pas par les brokers, et comment les sourcer.",
    image: DEFAULT_OG_IMAGE,
    type: "article",
  },
];

export const CITY_ROUTES: RouteMeta[] = [
  {
    path: "/investissement-hotelier/la-rochelle",
    title: "Investissement hôtelier La Rochelle · COCOAM",
    description:
      "Club-deals et co-investissement hôtelier à La Rochelle et sur la côte atlantique. Pipe et track record COCOAM.",
    image: `${SITE_URL}/images/projects/le-rupella/hero.webp`,
  },
  {
    path: "/investissement-hotelier/versailles",
    title: "Investissement hôtelier Versailles · COCOAM",
    description:
      "Investissement hôtelier à Versailles et Paris Ouest : track record COCOAM, actifs 4 étoiles et club-deals.",
    image: `${SITE_URL}/images/portfolio/residence-du-berry.webp`,
  },
];

export const STATIC_ROUTES: RouteMeta[] = [
  HOME_META,
  {
    path: "/contact",
    title: "Contact · COCOAM",
    description:
      "Contactez COCOAM pour co-investir sur un club-deal hôtelier. Family offices, investisseurs privés et apporteurs.",
    image: DEFAULT_OG_IMAGE,
  },
  {
    path: "/mentions-legales",
    title: "Mentions légales · COCOAM",
    description: "Mentions légales du site COCOAM, véhicule d'investissement hôtelier du groupe Cocobiches.",
    image: DEFAULT_OG_IMAGE,
  },
  {
    path: "/politique-confidentialite",
    title: "Politique de confidentialité · COCOAM",
    description: "Politique de confidentialité et traitement des données personnelles par COCOAM.",
    image: DEFAULT_OG_IMAGE,
  },
  ...INSIGHT_ROUTES,
  ...CITY_ROUTES,
  ...PROJECT_ROUTES,
];

export function getRouteMeta(pathname: string): RouteMeta {
  const normalized = pathname.endsWith("/") && pathname.length > 1 ? pathname.slice(0, -1) : pathname;
  return STATIC_ROUTES.find((route) => route.path === normalized) ?? HOME_META;
}

export function absoluteUrl(path: string) {
  return `${SITE_URL}${path === "/" ? "" : path}`;
}
