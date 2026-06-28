# FarmBrain — Site web vitrine

Site vitrine bilingue (FR/EN) de l'écosystème **FarmBrain**

- **AgriBot** — robot agricole autonome (vision par ordinateur + serre IoT)
- **Akili** — plateforme de gestion RH / pointage / paie des plantations (en production depuis fév. 2025)

## Stack
- **Frontend** : Angular 20 (standalone, signals), i18n maison FR/EN, SCSS.
- **Backend** : Node.js + Express (API JSON sur les vraies métriques de production).

## Innovations interactives
1. **Vision IA AgriBot** — détection maladies / comptage de pieds (overlay animé).
2. **Pointage vocal multilingue** — Web Speech API (FR) + démo Dioula / Malinké / Baoulé.
3. **Assistant IA data** — chat qui interroge les métriques (présence, montants, anomalies). Moteur par
   règles ; bascule automatiquement sur Claude (`claude-opus-4-8`) si `ANTHROPIC_API_KEY` est défini.
4. **Carte temps réel** — 9 sites cliquables en Côte d'Ivoire + compteurs animés.

## Démarrer

```bash
npm install        # installe racine + server + frontend (via postinstall)
npm run dev        # API sur :3100  +  site sur http://localhost:4200
```

Ouvrir **http://localhost:4200** (le proxy redirige `/api/*` vers le backend `:3100`).

### Mode production (un seul serveur)
```bash
npm run build      # build Angular -> frontend/dist
npm start          # Express sert le site + l'API sur http://localhost:3100
```

### Docker (image unique : site + API)
```bash
docker compose up --build      # → http://localhost:8090
# ou, sans compose :
docker build -t farmbrain-site .
docker run -p 8090:3100 farmbrain-site
```
Le `Dockerfile` est multi-stage : il build Angular puis lance un conteneur Node qui sert le site
**et** l'API sur le même port (3100 interne, mappé sur 8090). Pour activer Claude :
`docker run -e ANTHROPIC_API_KEY=sk-ant-... -p 8090:3100 farmbrain-site`.

### Déploiement sur Render
Le dépôt contient un Blueprint [`render.yaml`](render.yaml) (service Docker unique).

1. Sur [dashboard.render.com](https://dashboard.render.com) → **New +** → **Blueprint**.
2. Connecter le dépôt **Toure138/FarmBrain** → Render lit `render.yaml` et crée le service `farmbrain`.
3. **Apply** → Render build le Dockerfile et déploie. URL publique : `https://farmbrain.onrender.com`.

Health check : `/api/metrics`. `autoDeploy` est activé → chaque push sur `main` redéploie.
Plan `free` : le service s'endort après ~15 min d'inactivité (réveil en ~30 s à la 1ʳᵉ requête).

### Assistant IA avec Claude (optionnel)
```bash
# PowerShell
$env:ANTHROPIC_API_KEY = "sk-ant-..."; npm start
```
Sans clé, l'Assistant répond via le moteur par règles (hors-ligne).

## Structure
```
server/      Express + data/*.json (métriques, sites, activités réelles)
frontend/    Angular (pages, layout, core/i18n, features = 4 démos IA)
frontend/public/img/    images extraites du dossier i-Lab 2026
frontend/public/i18n/   dictionnaires fr.json / en.json
```

> Note : certaines images du dossier source sont volumineuses (jusqu'à ~9 Mo). Pour la mise en ligne,
> pensez à les compresser (TinyPNG / `sharp`) afin d'accélérer le premier chargement.
