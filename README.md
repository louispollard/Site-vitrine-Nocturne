# Nocturne - Site vitrine (Next.js)

Site vitrine premium pour Nocturne avec 4 pages :
- `/`
- `/bars`
- `/clients`
- `/nocturnes`

## Stack
- Next.js (App Router)
- TypeScript
- TailwindCSS
- Framer Motion
- Nodemailer (API route pour formulaire bars)
- Smart download iOS/Android (`/telecharger`)

## Installation
```bash
npm install
```

## Lancement en local
```bash
npm run dev
```

## Build production
```bash
npm run build
npm run start
```

## Variables d'environnement
Copier `.env.example` vers `.env.local` puis renseigner :
- `NEXT_PUBLIC_SITE_URL`
- `SMTP_HOST`
- `SMTP_PORT`
- `SMTP_USER`
- `SMTP_PASS`
- `SMTP_FROM`
- `NOCTURNE_INBOX_EMAIL`
- `NEXT_PUBLIC_INSTAGRAM_URL`
- `NEXT_PUBLIC_CONTACT_EMAIL`
- `APPLE_APP_URL` (optionnel, App Store)
- `GOOGLE_PLAY_URL` (optionnel, Google Play)

Option alternative (si pas de SMTP) :
- `FORMSPREE_ENDPOINT`

Protection anti-spam intégrée :
- Champ piège (honeypot) côté formulaire
- Limitation simple du nombre d'envois par IP côté API

## Branding (pipeline logo)
- Source de marque : `public/brand/nocturne-mark-master.svg`
- Mark canonique à remplacer en priorité : `public/brand/nocturne-mark.png`
- Logo lockup : `public/logo.svg`
- Favicon : `app/icon.svg`
- Social card : `public/og.jpg`
- Fichier utilisateur importé : `public/brand/logo-user-source-black.svg`

Quand un nouveau logo final est livré :
1. Remplacer `public/brand/nocturne-mark.png` (drop-in replacement, même nom).
2. Vérifier le rendu du header, favicon et OG.
3. Régénérer `public/logo.svg`, `app/icon.svg`, `public/og.jpg` si nécessaire.

## Contraintes éditoriales (à ne pas casser)
- Ne pas inventer de chiffres ou de claims marketing.
- Ne pas ajouter de carte (map).
- Bars : mentionner uniquement « Gratuit pour le moment ».
- Pas de promesse non vérifiable.
- CTA téléchargement : route `/telecharger` avec fallback Linktree si les URLs stores ne sont pas fournies.

## Modifier le contenu
- Textes principaux : `app/`
- Liens globaux (Linktree, Instagram, contact, site URL, route téléchargement) : `lib/constants.ts`
- FAQ : `app/page.tsx`, `app/bars/page.tsx`, `app/clients/page.tsx`
- État Nocturnes : `app/nocturnes/page.tsx`
- Captures app affichées sur le site : `public/app/`
- Section interactive des captures : `components/app-showcase.tsx`
- Redirection iOS/Android : `app/telecharger/route.ts`
- Formulaire bars (UX + validation) : `components/bars-contact-form.tsx`

## SEO inclus
- Metadata + Open Graph : `app/layout.tsx`
- Sitemap : `app/sitemap.ts`
- Robots : `app/robots.ts`

## Phase 2 - Tracking conversion (first-party)
- Endpoint tracking léger : `POST /api/track`
- Tracking des clics téléchargement par zone :
  - `header_desktop`
  - `mobile_sticky`
  - `home_hero`
  - `home_final`
  - `clients_hero`
  - `clients_final`
  - `nocturnes_cta`
  - `footer`
- Tracking redirection réelle store : `download_redirect` dans `app/telecharger/route.ts`
- Tracking formulaire bars :
  - `bars_lead_submit_success`
  - `bars_lead_submit_error`
- Tracking trafic global :
  - `page_view`
  - `web_vital` (LCP/CLS/INP/FCP/TTFB selon navigateur)

Les événements sont loggés en format JSON dans les logs serveur avec le préfixe `[track]`.

## Lecture KPI hebdo (phase 2)
Scripts disponibles :
- `npm run kpi:week`
- `npm run kpi:day`

Ces scripts appellent `vercel logs`, extraient les événements `[track]`, puis affichent :
- funnel téléchargement (clics CTA -> redirections store)
- répartition des sources de clics/redirections
- succès/erreurs du formulaire bars
- top pages vues
- synthèse web vitals (avg + p75)

Mode fichier (si vous avez déjà exporté des logs) :
```bash
node scripts/weekly-kpi.mjs --input ./logs.jsonl
```
