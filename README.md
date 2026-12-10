# BalletKit — site statique

Site en HTML/CSS/JS pur (aucune installation, aucun build).

## Mettre en ligne

**Netlify (le plus simple)**
1. Va sur https://app.netlify.com/drop
2. Glisse-dépose le dossier `balletkit` entier → le site est en ligne en quelques secondes.

**Vercel**
1. Crée un compte sur https://vercel.com, puis « Add New → Project ».
2. Importe le dossier (via GitHub ou la CLI `vercel` dans ce dossier).
3. Framework : « Other », pas de commande de build, dossier de sortie : `.`

## Structure
- `index.html` Home · `learn.html` · `themes.html` · `guide.html` · `offers.html` · `planner.html` (AI Lesson Planner, 4 étapes)
- `events.html` · `shows.html` · `show-themes.html` · `show-ballets.html` · `costumes.html`
- `css/styles.css` : couleurs et typos (variables en haut du fichier)
- `js/main.js` : menu mobile + logique du planner
- `images/` : toutes les images exportées du Figma

## Modifier
- Couleurs : variables `--cream`, `--wine`, `--blush`, `--mauve` dans `css/styles.css`.
- Textes : directement dans les fichiers `.html`.
- Images : remplace un fichier dans `images/` en gardant le même nom.
