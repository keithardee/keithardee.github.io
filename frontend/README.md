# Keith Ardee Lazo - Portfolio Frontend

Last updated: December 27, 2026

This directory contains the React frontend for Keith Ardee Lazo's personal portfolio. It showcases education, experience, selected projects, certificates, technical skills, and contact information.

## Features

- Responsive portfolio sections for the introduction, about, experience, projects, and contact information
- Project showcase with screenshots, a rotating gallery for projects with more than two images, and hover image changes for two-image projects
- Project detail panels with larger screenshots, plain-language descriptions, key features, technologies, and contribution details where available
- Certificates and technology stack showcase
- Contact form with user feedback

Project descriptions and images are maintained in `src/data/portfolio.js`. Experience entries are maintained in `src/data/experiences.js`. Project screenshots are stored in `public/projects/`.

## Tech stack

- React 18
- Vite
- Tailwind CSS
- React Router
- Lucide React and React Icons
- EmailJS

## Requirements

- Node.js (LTS recommended)
- npm

## Local development

Run these commands from the `frontend/` directory:

```bash
npm install
npm run dev
```

Vite prints the local development URL in the terminal (usually `http://localhost:5173`).

## Build and preview

Create a production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

The generated static site is placed in `dist/`.

## Lint

Run the configured ESLint command:

```bash
npm run lint
```

## Deployment

The `deploy` script publishes the contents of `dist/` to the `gh-pages` branch:

```bash
npm run build
npm run deploy
```

Ensure the repository's GitHub Pages settings are configured to serve the `gh-pages` branch. If the contact form depends on environment configuration, set the required values before building; frontend environment variables are included in the generated client bundle and must not contain secrets.

## Repository structure

```text
frontend/
├── public/
│   ├── assets/       # Profile photo, CV, and other static assets
│   └── projects/     # Portfolio project screenshots
└── src/
    ├── components/  # Portfolio sections and shared UI
    ├── data/        # Project, certificate, and experience content
    ├── hooks/       # UI and data hooks
    └── pages/       # Application pages
```
