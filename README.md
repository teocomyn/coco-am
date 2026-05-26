# COCOAM · Site vitrine

Site institutionnel de **COCOAM**, véhicule d'investissement hôtelier du groupe Cocobiches.  
Objectif : convaincre family offices, investisseurs privés et apporteurs d'affaires de **co-investir** sur des club-deals hôteliers.

**Production visée :** [cocoam.fr](https://cocoam.fr)  
**Repo :** [github.com/teocomyn/coco-am](https://github.com/teocomyn/coco-am)

---

## Ce que fait le site

| Rôle | Détail |
|------|--------|
| **Crédibilité** | Track record, chiffres, témoignages, mentions légales |
| **Preuve** | Portefeuille (Versailles → Nice), globe interactif, fiches projets |
| **Conviction** | Méthode bento, équipe, pipe (Le Rupella, Hôtel Sportif) |
| **Conversion** | Formulaire investisseur qualifié, CTA « Échanger sur un co-investissement » |
| **SEO** | Insights, pages ville, sitemap, meta par route, schema.org |

---

## Parcours home

```
Hero → Track record → Portefeuille → Méthode → Équipe → Opportunités → Contact → Footer
```

CTA unique partout : **« Échanger sur un co-investissement »** → `/contact`

---

## Pages

| URL | Contenu |
|-----|---------|
| `/` | Page d'accueil |
| `/contact` | Formulaire + FAQ investisseur |
| `/projets/le-rupella` | Pipe · La Rochelle (hero Halide) |
| `/projets/hotel-sportif-st-jorioz` | Pipe · Annecy |
| `/projets/residence-du-berry` | Portefeuille · Versailles |
| `/projets/jo-and-joe` | Portefeuille · Accor |
| `/projets/hotel-boronali` | Portefeuille · Paris |
| `/projets/kitsungi` | Portefeuille · Nice |
| `/insights` | Blog / analyses |
| `/insights/comment-structurer-un-club-deal-hotelier` | Article |
| `/insights/off-market-hotellerie` | Article |
| `/investissement-hotelier/la-rochelle` | Page SEO ville |
| `/investissement-hotelier/versailles` | Page SEO ville |
| `/mentions-legales` | Légal |
| `/politique-confidentialite` | RGPD |

---

## Identité visuelle

| Token | Hex | Usage |
|-------|-----|-------|
| Rouge COCOAM | `#A31920` | CTA, accents, footer |
| Beige doré | `#E8DDB1` | Fonds alternés, cartes |
| Crème | `#FDFAF0` | Fond principal |
| Noir doux | `#1A1A1A` | Texte |

**Typographie :** Montserrat (sans-serif, self-hosted latin-only)  
**Ton éditorial :** premium, factuel, club-deal hôtelier — pas de promesse de rendement non disclaimée.

---

## Contenu · où modifier quoi

Tout le copy éditorial est centralisé. **Ne pas disperser le texte dans les composants.**

| Fichier | Contenu |
|---------|---------|
| [`src/data/content.ts`](src/data/content.ts) | Stats hero, track record, équipe, opportunités, FAQ, légal, navigation, globe |
| [`src/data/portfolio-projects.ts`](src/data/portfolio-projects.ts) | Fiches portefeuille (Berry, Jo&Joe, Boronali, Kitsungi) |
| [`src/data/insights.ts`](src/data/insights.ts) | Articles Insights |
| [`src/data/city-pages.ts`](src/data/city-pages.ts) | Pages investissement par ville |
| [`src/seo/route-meta.ts`](src/seo/route-meta.ts) | Title / description / OG par route (SEO + build) |
| [`public/images/`](public/images/) | Photos, logos, OG image |

### Chiffres & placeholders

Dans `content.ts`, les chiffres utilisent `placeholder: false` quand validés.  
Performance deals : `confidential: true` → affiche « Performance disponible sur demande ».  
LinkedIn équipe : renseigner `linkedin` dans `TEAM_MEMBERS`.

### Nouvel article Insights

1. Ajouter l'article dans `src/data/insights.ts`
2. Ajouter la route meta dans `src/seo/route-meta.ts` + `scripts/inject-meta-html.mjs`
3. Ajouter l'URL dans `public/sitemap.xml`

---

## Formulaire contact

Prêt pour **Formspree** :

```bash
cp .env.example .env
# VITE_FORMSPREE_ID=votre_id
```

Champs : profil, montant indicatif, horizon, source, consentement RGPD.  
Sans `VITE_FORMSPREE_ID`, le formulaire simule un envoi (dev uniquement).

---

## Performance

- Fonts **latin-only** (~56 KB vs ~500 KB avant)
- **Lazy-load** : sections home below-fold, globe Cobe, routes secondaires
- **AVIF** auto-généré au build (`npm run images:avif`)
- Composant [`OptimizedImage`](src/components/ui/OptimizedImage.tsx) : `<picture>` AVIF + WebP
- Chunks séparés : React, Motion, Cobe, Router

---

## SEO

- Meta dynamiques client : [`usePageMeta`](src/hooks/usePageMeta.ts)
- Meta statiques build : `scripts/inject-meta-html.mjs` → HTML par route pour LinkedIn / WhatsApp
- [`public/sitemap.xml`](public/sitemap.xml) · [`public/robots.txt`](public/robots.txt)
- Schema.org : `Organization` + `FinancialService` dans `index.html`

---

## Développement

```bash
npm install
npm run dev          # http://localhost:5173
npm run build        # AVIF + Vite + injection meta
npm run preview      # Preview production
npm run lint
```

Stack : React 19 · TypeScript · Vite 8 · Tailwind v4 · React Router 7 · Motion · Cobe (globe)

---

## Déploiement (Vercel)

1. Importer le repo `teocomyn/coco-am`
2. Framework : **Vite** · Build : `npm run build` · Output : `dist`
3. Variable d'environnement : `VITE_FORMSPREE_ID`
4. Domaine : `cocoam.fr`

[`vercel.json`](vercel.json) : rewrite SPA (les fichiers `dist/contact/index.html` etc. sont servis en priorité pour le SEO).

CI GitHub Actions : lint + build à chaque push sur `main`.

---

## Structure du code

```
src/
├── components/
│   ├── layout/       Header, Footer, Breadcrumbs, CTA sticky/mobile
│   ├── sections/     Hero, TrackRecord, Portfolio, Method, Team…
│   └── ui/             Formulaire, globe, slider, OptimizedImage
├── data/               Contenu éditorial
├── pages/              Routes React
├── seo/                Constants + meta par route
└── hooks/              usePageMeta
scripts/
├── generate-avif.mjs   Conversion images build
└── inject-meta-html.mjs  Meta OG par route
```

---

## Checklist avant mise en prod

- [ ] `VITE_FORMSPREE_ID` configuré sur Vercel
- [ ] Chiffres hero / track record validés par François
- [ ] RCS, capital, SIRET dans `LEGAL_INFO`
- [ ] LinkedIn équipe (François, Élise minimum)
- [ ] `GOOGLE_BUSINESS_URL` dans `src/seo/constants.ts` si fiche Google créée
- [ ] Disclaimer investissement relu avocat AMF/ORIAS
- [ ] Domaine `cocoam.fr` pointé sur Vercel

---

## Contact projet

**Site :** contact@cocoam.fr  
**Éditeur :** COCOAM · Cocobiches · Paris 75008
