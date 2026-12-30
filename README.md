# Neelesh Choudhary — Portfolio

Personal portfolio built with **React, TypeScript, and Vite**, showcasing my technical projects, skills, experience, and product case studies.

🌐 **Live Website:** https://portfolio-frontend-ten-pied.vercel.app/

## Tech Stack

- React
- TypeScript
- Vite
- HTML5
- CSS3
- JavaScript
- Git & GitHub
- Vercel

## Features

- Responsive portfolio design
- TypeScript-powered React components
- Reusable and strongly typed components
- Project showcase
- Project category filtering
- Project search functionality
- Product page with two case studies: Blinkit ReturnSync and OYO Arrival Assist
- Dark / light theme toggle
- Scroll fade-in + slide-up reveal on every page, section and card (plays once)
- Faster, subtler reveal inside case studies (0.4s fade, 8px rise)
- Simple smooth scrolling for nav, Explore my work and Back to top
- Interactive case-study widgets: ReturnSync free/paid toggle and price slider, Arrival Assist guest flow
- Live demo and repository links on project cards
- Resume button linking to the latest resume
- Typed project data and interfaces
- Modern UI and styling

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

### 1. Clone the repository

```bash
git clone https://github.com/neeleshxq/Portfolio-frontend.git
```

### 2. Navigate to the project

```bash
cd Portfolio-frontend
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

## TypeScript Validation

Run the TypeScript compiler check:

```bash
npx tsc --noEmit
```

## Production Build

```bash
npm run build
```

## Routes

- `/` — Home (about, experience, projects, skills, contact)
- `/product` — Product case studies
- `/product/blinkit-returnsync` — Blinkit ReturnSync
- `/product/oyo-arrival-assist` — OYO Arrival Assist

`vercel.json` rewrites all routes to `index.html` so direct links work on Vercel.

## Deployment

The portfolio is hosted on Vercel and connected to GitHub for automatic deployments from the `main` branch.

## Author

**Neelesh Choudhary**

IIT Mandi

- GitHub: https://github.com/neeleshxq
- Portfolio: https://portfolio-frontend-ten-pied.vercel.app/