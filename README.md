# Larry To Portfolio

Premium editorial-style personal portfolio built with Next.js, Tailwind CSS, and TypeScript.

## Stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS v4
- Semantic HTML, responsive layout, and manual light and dark mode toggle

## Local Development

1. Install dependencies:

```bash
npm install
```

2. Start development server:

```bash
npm run dev
```

3. Open:

http://localhost:3000

## Production Checks

Run lint:

```bash
npm run lint
```

Run production build:

```bash
npm run build
```

## Vercel Deployment Workflow

1. Push this project to a GitHub repository.
2. Go to Vercel and import the repository.
3. Keep defaults:
- Framework preset: Next.js
- Build command: npm run build
- Output directory: .next
4. Deploy.
5. For future updates, push to your default branch and Vercel will auto-deploy.

Optional Vercel CLI workflow:

```bash
npm i -g vercel
vercel
vercel --prod
```

## Content Source Notes

Current copy synthesizes public GitHub profile data and your provided LinkedIn experience details. Replace or refine any section after you provide final resume content.

## Key Files

- src/app/page.tsx: Main page sections and structure
- src/app/globals.css: Design system, layout, and interaction styling
- src/data/portfolio.ts: Portfolio copy and structured content
- src/components/theme-toggle.tsx: Manual light and dark mode switch
