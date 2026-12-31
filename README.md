# Systems in Motion — Navadeep Reddi

An original editorial developer portfolio built with plain HTML, CSS and JavaScript. The 2027 design uses warm ivory, deep ink, electric coral, lime and teal; it includes responsive light/dark themes and Java engineering case studies.

## Highlights

- Real profile photograph and existing resume asset.
- RescueLink, SecureVault and CareBridge case studies grounded in source repositories; ParkEase is explicitly labeled as a concept.
- Actual SecureVault preview, plus clearly labelled architecture illustrations for the other projects.
- Interactive request lifecycle demonstrating Client → REST API → Controller → Service → Repository → Database → Response. The simulation sends no live API requests.
- Keyboard-operable navigation, reduced-motion support, responsive layouts and saved theme preferences.
- Live demo links preserved, including the SecureVault safety notice. Project status is not a claim of production readiness.

## Run locally

```sh
python -m http.server 8000
```

Open http://localhost:8000. No npm install or build process is required. Google Fonts are optional; system font fallbacks work offline.

## Structure

- `index.html`: semantic page and portfolio content
- `css/style.css`, `css/responsive.css`, `css/animations.css`: design and motion
- `js/main.js`: navigation, theme, interaction and lifecycle demonstration
- `assets/`: original portrait, resume, project preview, and site mark

The source is designed for static hosting. Use the full original resume PDF or replace it with a current verified version as needed.
