# Déploiement USA States sur GitHub Pages

URL du site : https://titouanvh.github.io/usa-states/
Repo : https://github.com/Titouanvh/usa-states

## Pourquoi cette méthode
GitHub Pages ne sert que des fichiers statiques (pas de serveur Next.js).
Le token GitHub (PAT) a le scope `repo` mais PAS `workflow`, donc on ne peut
pas utiliser un workflow GitHub Actions (push de `.github/workflows/` bloqué).
On déploie donc en poussant le site compilé sur la branche `gh-pages`.

## Préparation déjà faite (config du projet)
- `next.config.ts` : `output: "export"`, `basePath: "/usa-states"`,
  `trailingSlash: true`, `distDir: "out"`, `images: { unoptimized: true }`.
- Route serveur `src/app/api/news/route.ts` supprimée (impossible en statique).
- `src/components/ui/ticker.tsx` remplacé par un bandeau d'info statique.
- Nav en `next/link` (gère automatiquement le préfixe `/usa-states/`).
- `.nojekyll` présent dans `public/` (copié dans `out/`).

## Déployer après une modification
1. Être sur la branche `main` avec les modifs commitées.
2. Lancer : `./deploy.sh`
   - Compile le site (`npm run build` -> dossier `out/`).
   - Copie `out/` sur une branche de travail `gh-pages`.
   - Commit + push en force sur `gh-pages`.
   - Nettoie la branche de travail.
3. Attendre ~1 min, le site est live à l'URL ci-dessus.

## Déploiement manuel (si pas de script)
```
npm run build
git worktree add .deploy-ghpages gh-pages
cd .deploy-ghpages
git rm -rf . ; git clean -fdx
cp -R ../out/. .
git add -A
git commit -m "Site statique"
git push -f origin gh-pages
cd ..
git worktree remove .deploy-ghpages --force
```

## Description du repo (français, minimaliste)
"Comparateur des États des USA"
Modifier : `gh repo edit Titouanvh/usa-states --description "..."`

## Activer GitHub Pages (déjà fait)
Settings > Pages > Source : branche `gh-pages`, dossier `/`.
L'URL finale utilise automatiquement le `basePath` (`/usa-states/`).
