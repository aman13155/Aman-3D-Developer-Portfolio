# Aman — 3D Developer Portfolio

Interactive developer studio, AI research, project case studies, credentials, résumé and recruiter directory.

## Run locally

```bash
python -m http.server 8000 --directory dist
```

Open http://localhost:8000. The site is static and requires no API keys or backend. The optional WebGL renderer is bundled in `dist/engine.js`; its editable Three.js source is in `src/engine.js`. The lightweight room remains available without WebGL.

## Deploy

Import the repository into Vercel using the Other framework preset and `dist` as the output directory. No build command is required. `vercel.json` provides these settings.

## Features

- Interactive 3D room, shortcuts, minimap, tour and graphics controls
- Searchable project catalogue, research/preprints, credentials and recruiter mode
- ATS-friendly résumé with print and PDF download
- Local code and DNA demos, email contact and tentative interview requests

Research preprints and external demos are linked to their original hosts. The local Python-style playground is a restricted expression interpreter, not a full Python runtime.
