# RuFlix — modèle de site de streaming

Site statique responsive en HTML, CSS et JavaScript. Aucun compte, aucune base de données et aucun serveur applicatif requis.

## Contenu du projet

- `index.html` : structure des pages et fenêtres modales
- `styles.css` : design bleu nuit et cyan, responsive
- `catalog.js` : catalogue modifiable
- `app.js` : recherche, filtres, fiches et lecteur
- `assets/favicon.svg` : icône du site

## Tester sur ton ordinateur

Ouvre `index.html` dans un navigateur. Pour un aperçu plus fiable, lance un petit serveur local depuis ce dossier :

```bash
python -m http.server 8000
```

Puis ouvre `http://localhost:8000`.

## Ajouter tes films et séries

Ouvre `catalog.js` et ajoute un objet dans `window.RUFLIX_CATALOG` :

```js
{
  id: "mon-film-01",
  title: "Titre de mon film",
  type: "Film", // ou "Série"
  year: 2025,
  duration: "1 h 30",
  genre: "Aventure",
  rating: "Tout public",
  description: "Résumé du contenu.",
  accent: "blue",
  label: "À DÉCOUVRIR",
  videoUrl: "https://exemple.org/ma-video.mp4",
  license: "Licence et source du contenu."
}
```

`videoUrl` doit être une URL directe vers une vidéo lisible par le navigateur (par exemple MP4/H.264), que tu as le droit de diffuser. Pour une fiche sans vidéo, mets `videoUrl: ""`.

La vidéo CC0 de démonstration déjà configurée est un clip de fleurs, pas un film. Les autres fiches sont des exemples à remplacer.

**Important :** ne mets pas de films ou séries commerciaux protégés en ligne sans autorisation. Vérifie la licence, les droits de diffusion et les règles applicables dans chaque pays. RuFlix ne fournit pas de flux de films protégés.

## Déploiement sur Cloudflare Pages (recommandé)

1. Crée un compte sur [Cloudflare](https://dash.cloudflare.com/).
2. Crée un dépôt GitHub et envoie-y tous les fichiers de ce dossier.
3. Dans Cloudflare, ouvre **Workers & Pages** puis **Create application** → **Pages** → **Connect to Git**.
4. Connecte GitHub et sélectionne ton dépôt `ruflix`.
5. Pour un site statique sans build :
   - Framework preset : **None**
   - Build command : laisser vide
   - Build output directory : `/` ou `.` selon l'écran Cloudflare
6. Lance le déploiement. Cloudflare fournira une adresse `*.pages.dev`.
7. Chaque mise à jour poussée sur la branche configurée déclenchera un nouveau déploiement.

## Déploiement sur GitHub Pages (alternative)

1. Dans le dépôt GitHub, ouvre **Settings** → **Pages**.
2. Choisis **Deploy from a branch**.
3. Sélectionne `main` et le dossier `/ (root)`, puis sauvegarde.
4. Attends la publication et ouvre l'URL affichée dans la section Pages.

Tu peux choisir Cloudflare Pages ou GitHub Pages ; il n'est pas nécessaire d'utiliser les deux.

## Limites à connaître

- GitHub Pages et Cloudflare Pages hébergent les fichiers du site, pas un catalogue de longs métrages ni un service de stockage vidéo.
- Pour les vidéos, utilise un hébergeur autorisé compatible avec la lecture web, ou des fichiers que tu as le droit de distribuer. Vérifie ses limites de bande passante et ses conditions.
- Le site n'a pas d'administration en ligne : pour changer le catalogue, modifie `catalog.js` puis republie.
- La recherche et les filtres fonctionnent localement dans le navigateur.
