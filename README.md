# Site web de Glyde

Site vitrine statique (HTML, CSS et JS sans dépendance ni compilation), dans l'ambiance de l'application.

| Page | Contenu |
|---|---|
| `index.html` | accueil : promesse, fonctionnement, fonctionnalités, visite guidée, sécurité, API, tarifs, FAQ |
| `fonctionnalites.html` | détail des fonctionnalités, pré-contrôles, modes, prérequis, feuille de route |
| `api.html` | documentation de l'API REST v1 (aperçu : l'API arrive dans la prochaine version) |

## Voir en local

```bash
cd site
python -m http.server 8000
# puis ouvrir http://127.0.0.1:8000
```

## Publier

Le dossier se publie tel quel sur GitHub Pages, Vercel, Netlify ou tout hébergement statique.

## Ressources

- Captures : `assets/screens/`, prises sur l'application en mode démo.
- Police Inter : licence SIL OFL 1.1 (`assets/fonts/Inter-OFL.txt`).
- Photo de serveurs : Victor Grigas, CC BY-SA 3.0 (crédit dans le pied de page).
- Logos VMware et Proxmox : marques de leurs propriétaires, utilisées pour indiquer la compatibilité.
