import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import path from "node:path";

const SITE_URL = "https://cocoam.fr";
const DEFAULT_OG = `${SITE_URL}/images/og-image.png`;

/** Keep in sync with src/seo/route-meta.ts */
const ROUTES = [
  {
    path: "/",
    title: "COCOAM · Investissement et club-deals hôteliers",
    description:
      "COCOAM source, structure, gère et préside des club-deals hôteliers. Une équipe de co-investisseurs 100% opérationnels.",
    image: DEFAULT_OG,
    type: "website",
  },
  {
    path: "/contact",
    title: "Contact · COCOAM",
    description:
      "Contactez COCOAM pour co-investir sur un club-deal hôtelier. Family offices, investisseurs privés et apporteurs.",
    image: DEFAULT_OG,
  },
  {
    path: "/mentions-legales",
    title: "Mentions légales · COCOAM",
    description: "Mentions légales du site COCOAM.",
    image: DEFAULT_OG,
  },
  {
    path: "/politique-confidentialite",
    title: "Politique de confidentialité · COCOAM",
    description: "Politique de confidentialité COCOAM.",
    image: DEFAULT_OG,
  },
  {
    path: "/insights",
    title: "Insights · Club-deals hôteliers · COCOAM",
    description: "Analyses sur l'investissement hôtelier et les club-deals.",
    image: DEFAULT_OG,
  },
  {
    path: "/insights/comment-structurer-un-club-deal-hotelier",
    title: "Comment structurer un club-deal hôtelier · COCOAM Insights",
    description: "Ticket, gouvernance, holding : structurer un club-deal hôtelier.",
    image: DEFAULT_OG,
    type: "article",
  },
  {
    path: "/insights/off-market-hotellerie",
    title: "Off-market en hôtellerie · COCOAM Insights",
    description: "Sourcer des opérations hôtelières off-market.",
    image: DEFAULT_OG,
    type: "article",
  },
  {
    path: "/investissement-hotelier/la-rochelle",
    title: "Investissement hôtelier La Rochelle · COCOAM",
    description: "Co-investissement hôtelier à La Rochelle.",
    image: `${SITE_URL}/images/projects/le-rupella/hero.webp`,
  },
  {
    path: "/investissement-hotelier/versailles",
    title: "Investissement hôtelier Versailles · COCOAM",
    description: "Investissement hôtelier à Versailles et Paris Ouest.",
    image: `${SITE_URL}/images/portfolio/residence-du-berry.webp`,
  },
  {
    path: "/projets/le-rupella",
    title: "Le Rupella · La Rochelle · COCOAM",
    description: "Club-deal hôtelier à La Rochelle, rénovation 3 étoiles.",
    image: `${SITE_URL}/images/projects/le-rupella/hero.webp`,
  },
  {
    path: "/projets/hotel-sportif-st-jorioz",
    title: "Hôtel Sportif St Jorioz · COCOAM",
    description: "Club-deal hôtelier au lac d'Annecy.",
    image: `${SITE_URL}/images/projects/hotel-sportif-st-jorioz/hero.webp`,
  },
  {
    path: "/projets/residence-du-berry",
    title: "Hôtel La Résidence du Berry · COCOAM",
    description: "Actif hôtelier 4 étoiles à Versailles.",
    image: `${SITE_URL}/images/portfolio/residence-du-berry.webp`,
  },
  {
    path: "/projets/jo-and-joe",
    title: "Jo&Joe · COCOAM",
    description: "Co-investissement sur un actif Jo&Joe Accor.",
    image: `${SITE_URL}/images/portfolio/jo-and-joe.webp`,
  },
  {
    path: "/projets/hotel-boronali",
    title: "Hôtel Boronali · COCOAM",
    description: "Investissement hôtelier à Paris Montmartre.",
    image: `${SITE_URL}/images/portfolio/hotel-boronali.webp`,
  },
  {
    path: "/projets/kitsungi",
    title: "Appart'Hôtel Kitsungi · COCOAM",
    description: "Actif hôtelier à Nice.",
    image: `${SITE_URL}/images/projects/kitsungi/lounge-hero.webp`,
  },
];

function injectMeta(html, route) {
  const url = `${SITE_URL}${route.path === "/" ? "/" : route.path}`;
  const type = route.type ?? "website";

  let out = html;
  out = out.replace(/<title>[^<]*<\/title>/, `<title>${route.title}</title>`);
  out = out.replace(
    /<meta name="description"[^>]*>/,
    `<meta name="description" content="${route.description}" />`,
  );
  out = out.replace(
    /<meta property="og:title"[^>]*>/,
    `<meta property="og:title" content="${route.title}" />`,
  );
  out = out.replace(
    /<meta property="og:description"[^>]*>/,
    `<meta property="og:description" content="${route.description}" />`,
  );
  out = out.replace(/<meta property="og:type"[^>]*>/, `<meta property="og:type" content="${type}" />`);
  out = out.replace(/<meta property="og:url"[^>]*>/, `<meta property="og:url" content="${url}" />`);
  out = out.replace(
    /<meta property="og:image"[^>]*>/,
    `<meta property="og:image" content="${route.image ?? DEFAULT_OG}" />`,
  );

  const twitterBlock = `
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${route.title}" />
    <meta name="twitter:description" content="${route.description}" />
    <meta name="twitter:image" content="${route.image ?? DEFAULT_OG}" />
    <link rel="canonical" href="${url}" />`;

  if (!out.includes('rel="canonical"')) {
    out = out.replace("</head>", `${twitterBlock}\n  </head>`);
  }

  return out;
}

const distIndex = path.resolve("dist/index.html");
const baseHtml = readFileSync(distIndex, "utf8");

for (const route of ROUTES) {
  const html = injectMeta(baseHtml, route);
  if (route.path === "/") {
    writeFileSync(distIndex, html);
    continue;
  }

  const dir = path.resolve("dist", route.path.slice(1));
  mkdirSync(dir, { recursive: true });
  writeFileSync(path.join(dir, "index.html"), html);
  console.log(`Meta · ${route.path}`);
}

console.log(`Injected meta for ${ROUTES.length} routes.`);
