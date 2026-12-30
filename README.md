# Neelesh Choudhary — Portfolio

Personal portfolio built with **React, TypeScript, and Vite**, showcasing technical projects, experience, skills, and product case studies.

🌐 **Live Website:** https://portfolio-frontend-ten-pied.vercel.app/

## Tech Stack

- React
- TypeScript
- Vite
- HTML5 / CSS3
- Git & GitHub
- Vercel

## Features

### Portfolio
- Responsive portfolio design for desktop and mobile
- TypeScript-powered React components
- Reusable and strongly typed components
- Project showcase
- Project category filtering
- Project search functionality
- Dark / light theme toggle
- Live demo and repository links on project cards
- Resume button linking to the latest resume
- Typed project data and interfaces
- Modern UI and styling

### Product Case Studies
- Separate Product page with two case studies:
  - **Blinkit ReturnSync** — consolidated returns without removing customer choice
  - **OYO Arrival Assist** — getting guests from the booking to the door
- Interactive widgets: ReturnSync free/paid toggle and price slider, Arrival Assist guest flow

### Motion
- Scroll fade-in + slide-up reveal on every page, section, and card (plays once)
- Simple smooth scrolling for nav, Explore my work, and Back to top

**Final motion parameters**

| Page | Trigger | Fade time | Slide-up | Section spacing |
|---|---|---|---|---|
| Home | Fixed 100px from screen bottom | 0.6s | 22px | 112px desktop / 78px mobile |
| Product | 15% visible, 8% inside screen bottom | 0.7s | 22px | 64px desktop / 48px mobile (intro to work) |
| Case studies (inside) | 15% visible, 8% inside screen bottom | 0.4s | 8px | — |

## Routes

- `/` — Home (about, experience, projects, skills, contact)
- `/product` — Product case studies
- `/product/blinkit-returnsync` — Blinkit ReturnSync
- `/product/oyo-arrival-assist` — OYO Arrival Assist

`vercel.json` rewrites all routes to `index.html` so direct links work on Vercel.

## Project Structure

```text
src/
├── components/
│   ├── FilterBar.tsx
│   ├── ProjectCard.tsx
│   └── SearchBar.tsx
├── product/
│   ├── ProductPage.tsx
│   ├── product.css
│   └── productMarkup.ts
├── utils/
│   └── filterProjects.ts
├── data.ts
├── types.ts
├── main.tsx
└── vite-env.d.ts

vercel.json
index.html
package.json
tsconfig.json
vite.config.ts
```

## Getting Started

```bash
git clone https://github.com/neeleshxq/Portfolio-frontend.git
cd Portfolio-frontend
npm install
npm run dev
```

## TypeScript Validation

```bash
npx tsc --noEmit
```

## Production Build

```bash
npm run build
```

## Deployment

Hosted on Vercel, connected to GitHub for automatic deployments from the `main` branch.

## Author

**Neelesh Choudhary** — IIT Mandi

- GitHub: https://github.com/neeleshxq
- Portfolio: https://portfolio-frontend-ten-pied.vercel.app/
