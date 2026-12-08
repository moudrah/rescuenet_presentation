# RescueNet X.0 — Présentation

Présentation Slidev du projet **RescueNet X.0** (jumeau numérique et aide à la décision pour les feux de forêt, plan ORSEC).
Module « Modélisation des systèmes », ENSMR ISIP, Groupe 5, encadré par Pr Meryem Gallab.

Thème : `purplin` (même thème que la présentation UML).

## Lancer avec Docker

```bash
# Présentation avec rechargement à chaud -> http://localhost:3030
docker compose up --build

# Export PDF -> out/rescuenet.pdf
docker compose --profile export run --rm --build pdf
```

Modifier `slides.md` : la page se recharge toute seule.

## Lancer sans Docker

```bash
npm install --legacy-peer-deps
npm run presentation   # http://localhost:3030
npm run export         # PDF
```

## Structure

- `slides.md` : les diapositives
- `public/` : logos (`enim.png`, `LOGO_MINES-RABAT.png`) et images des diagrammes
- `components/`, `layouts/`, `styles/` : thème

## État

Diapos 1 à 6 (introduction, plan) rédigées. Diapos 7-8 (exigences) : emplacements des diagrammes à remplir
(`public/exigences-1.png`, `public/exigences-2.png`). Diapos 9 à 17 : titres seuls. Diapo 18 : remerciements.
