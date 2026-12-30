# Aman — 3D Developer Portfolio

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE) [![Three.js](https://img.shields.io/badge/Three.js-WebGL-black)](https://threejs.org/)

An immersive, interactive developer portfolio that presents my software projects, AI/ML research, credentials, career journey and résumé through a virtual 3D workspace.

[**Open portfolio**](https://aman-studio-13155.aman-iit-0685.chatgpt.site)

The interactive room and lightweight recruiter directory are designed for both mobile and desktop. Access to the existing published site may require authorization.

## Features

| Feature | Description |
| --- | --- |
| Interactive studio | Explore room objects, camera controls, minimap, visitor tour and arcade |
| Projects | Searchable project catalogue, case studies, source code and live demo links |
| Research lab | Research dashboard, architecture, preprint links and technical skills |
| Credentials | Certificate wall and issuer verification links |
| Career | Timeline, internships, job interests and recruiter-friendly directory |
| Résumé | ATS-friendly web résumé, downloadable PDF and print-to-PDF support |
| Developer tools | Interactive terminal, restricted Python-style expression playground and DNA sequence analysis |
| Contact | Email enquiries, tentative interview requests, calendar export and portfolio sharing |
| Performance | WebGL enhancement, lightweight fallback, graphics-quality controls, low-power mode and lazy-loaded images |
| Accessibility | Keyboard navigation, responsive layouts and reduced-motion preferences |

## Technology stack

- **Frontend:** HTML5, CSS3 and vanilla JavaScript
- **3D:** Three.js and WebGL, with a lightweight CSS-based room fallback
- **Storage and interaction:** Browser-native APIs; no backend or API keys required
- **Deployment:** Static hosting, with Vercel configuration included

## Project structure

```text
Aman-3D-Developer-Portfolio/
├── dist/
│   ├── index.html             # Interactive room
│   ├── studio.js              # Room navigation and camera
│   ├── studio.css             # Room styles
│   ├── plus.js                # Room tools and interactions
│   ├── plus.css               # Additional room controls
│   ├── engine.js              # Bundled WebGL renderer
│   ├── hub.html                # Searchable recruiter directory
│   ├── hub.css                 # Directory styles
│   ├── hub.js                  # Search and interactive tools
│   ├── resume.html             # ATS-friendly résumé page
│   ├── resume-ats.css          # Responsive and print styles
│   ├── resume.js               # Print control
│   ├── Aman_Tarikere_Resume.pdf
│   └── three-LICENSE.txt
├── src/
│   └── engine.js               # Editable Three.js renderer source
├── vercel.json                 # Static deployment settings
├── LICENSE
└── README.md
```

The `dist` directory includes the runnable website and supporting images, PDFs and legacy recruiter page.

## Run locally

No package installation or build step is needed to serve the existing bundled website.

```bash
git clone https://github.com/aman13155/Aman-3D-Developer-Portfolio.git
cd Aman-3D-Developer-Portfolio
python -m http.server 8000 --directory dist
```

Open [http://localhost:8000](http://localhost:8000).

The bundled renderer is already included in `dist/engine.js`. Editing and rebundling the optional Three.js source requires a separate compatible build setup.

## Deploy to Vercel

[Import the repository into Vercel](https://vercel.com/new) and use the settings below.

| Setting | Value |
| --- | --- |
| Project name | `aman-3d-developer-portfolio` |
| Framework preset | Other |
| Root directory | `./` |
| Build command | None |
| Output directory | `dist` |
| Production branch | `main` |

The included `vercel.json` configures the static output. Once Vercel authorizes the GitHub repository connection, pushes to `main` can trigger automatic production deployments. This README does not claim that a Vercel deployment has already been completed.

## Privacy and limitations

- The code playground is a restricted Python-style expression interpreter, not a full Python runtime.
- The local DNA demo provides basic educational sequence statistics, not clinical analysis.
- Interview requests require confirmation by email; there is no automatic booking backend.
- External project demos and research preprints are hosted separately. Their availability and access terms may vary.

## License

The original portfolio software is licensed under the [MIT License](LICENSE).

Copyright © 2026 Aman. The license applies to the original code and associated software documentation, not to personal photographs, résumé content, personal information, research papers, or third-party assets. Three.js retains its original license, included in [dist/three-LICENSE.txt](dist/three-LICENSE.txt).

## Author

**Aman** — [GitHub](https://github.com/aman13155)

MCA graduate with interests in AI/ML, bioinformatics research and full-stack software development.
