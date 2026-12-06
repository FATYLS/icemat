# icemat — scroll cinéma

Site vitrine d'icemat, un bar à matcha glacé fictif. Un film (le matcha versé sur la glace) avance image par image avec le scroll, puis le rituel, la carte, l'offre à emporter, la boutique et le bar.

**Stack :** Next.js 16 (App Router) · React 19 · TypeScript · GSAP + ScrollTrigger · Lenis

## Lancer en local

```bash
npm install
npm run dev
```

Puis ouvre http://localhost:3000.

## Déployer sur Vercel

**Option 1, via GitHub (recommandé)**

```bash
git init
git add .
git commit -m "icemat : scroll cinéma"
git branch -M main
git remote add origin https://github.com/<ton-compte>/icemat.git
git push -u origin main
```

Sur vercel.com : **Add New → Project → Import** le dépôt `icemat` → **Deploy**. Vercel détecte Next.js tout seul, il n'y a rien à configurer.

**Option 2, en ligne de commande**

```bash
npx vercel        # préproduction
npx vercel --prod # production
```

## Structure

```
public/
  frames/f_000.jpg … f_120.jpg   les 121 images du film (1600 px)
  img/                           les photos des sections
src/
  app/layout.tsx                 métadonnées, polices (Fraunces + Inter Tight)
  app/page.tsx                   assemblage des sections
  app/globals.css                tout le style
  lib/data.ts                    textes, prix, étapes du rituel, timing du film
  components/
    Film.tsx                     canvas piloté par le scroll + les 5 textes
    Ritual.tsx                   plans plein écran qui se recouvrent (sticky)
    Menu.tsx, TakeAway.tsx, Shop.tsx, BarSection.tsx, Footer.tsx
    SmoothScroll.tsx             Lenis synchronisé avec ScrollTrigger
    PageMotion.tsx               apparitions et parallaxes des sections
    Wordmark.tsx                 logo « icemat », le point du i est un glaçon (Cubo)
```

## Modifier le contenu

- **Textes, prix, produits :** `src/lib/data.ts`
- **Moment où chaque texte du film apparaît :** `BEAT_WINDOWS` dans `src/lib/data.ts` (valeurs de 0 à 1 sur la longueur du film)
- **Longueur du film au scroll :** `.film { height: 600svh }` dans `globals.css`. Plus c'est haut, plus le film défile lentement.
- **Remplacer le film :** exporte de nouvelles images, par exemple avec
  `ffmpeg -i film.mp4 -vf "select=not(mod(n\,2)),scale=1600:-2" -vsync vfr -q:v 5 -start_number 0 public/frames/f_%03d.jpg`
  puis mets à jour `FRAME_COUNT` dans `data.ts`.

## Accessibilité

Si le système demande de réduire les animations (`prefers-reduced-motion`), le défilement fluide et les animations d'entrée sont coupés. Le film avance alors au scroll natif.

Marque, prix et adresse fictifs. Film et photos générés par IA.
