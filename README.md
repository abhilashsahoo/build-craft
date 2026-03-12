# BuildCraft

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![Open Source](https://img.shields.io/badge/Open%20Source-100%25-green.svg)](https://opensource.org)
[![Free to Use](https://img.shields.io/badge/Free%20to%20Use-✓-success.svg)](LICENSE)
[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.2-3178C6?logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-3.3-38B2AC?logo=tailwind-css)](https://tailwindcss.com/)

A modern, responsive construction company website built with Next.js 16, React 19, and Tailwind CSS. **Free and open source** — use it for your business, portfolio, or learning.

---

## Features

- **Responsive layout** — Mobile-first design with a slide-out menu and touch-friendly navigation
- **Hero + sections** — Services, Projects, About, and Contact with clear CTAs
- **DM Sans typography** — Clean, readable font across the site
- **Static export** — Builds to static HTML/CSS/JS for easy hosting (Vercel, Netlify, GitHub Pages, etc.)
- **shadcn/ui** — Accessible components (buttons, cards, forms, etc.)

---

## Prerequisites

- **Node.js** 18.17 or later ([nodejs.org](https://nodejs.org/))
- **npm**, **pnpm**, or **yarn**

---

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/abhilashsahoo/build-craft.git
cd build-craft
```

### 2. Install dependencies

**Using npm:**

```bash
npm install
```

**Using pnpm:**

```bash
pnpm install
```

**Using yarn:**

```bash
yarn install
```

---

## Usage

| Command        | Description                    |
|----------------|--------------------------------|
| `npm run dev`  | Start development server       |
| `npm run build`| Build for production (static)  |
| `npm run start`| Serve production build locally|
| `npm run lint` | Run ESLint                    |

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production build

```bash
npm run build
```

Output is generated in the `dist` folder (static export). Deploy the `dist` folder to any static host.

### Deploy to Vercel (recommended)

1. Push the repo to GitHub.
2. Import the project at [vercel.com](https://vercel.com) and connect the repo.
3. Vercel will detect Next.js and use the correct build command. Deploy.

---

## Project structure

```
├── app/
│   ├── layout.tsx    # Root layout, fonts, metadata
│   ├── page.tsx      # Home page
│   └── globals.css   # Global styles & theme
├── components/
│   ├── Navbar.tsx    # Fixed nav (glass over hero, mobile drawer)
│   ├── Hero.tsx      # Hero section
│   ├── Services.tsx  # Services grid
│   ├── Projects.tsx  # Featured projects
│   ├── About.tsx     # About + stats
│   ├── Contact.tsx   # Contact form + info
│   ├── Footer.tsx    # Footer links
│   └── ui/           # shadcn/ui components
├── lib/
│   └── utils.ts
├── next.config.js
├── tailwind.config.ts
└── package.json
```

---

## License

This project is licensed under the **MIT License** — you can use it for free in personal and commercial projects. See the [LICENSE](LICENSE) file for details.

---

## Contributing

Contributions are welcome. Open an issue or submit a pull request on GitHub.
