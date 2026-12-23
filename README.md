# olafenwa

Personal portfolio of **Hassan Olafenwa**, Full-Stack Software Engineer.

## Stack

- [Next.js 16](https://nextjs.org) (App Router) + React 19
- TypeScript (strict mode)
- Tailwind CSS v4
- ESLint + Prettier

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command          | Description                   |
| ---------------- | ----------------------------- |
| `npm run dev`    | Start dev server              |
| `npm run build`  | Production build              |
| `npm run start`  | Serve the production build    |
| `npm run lint`   | Run ESLint                    |
| `npm run format` | Format the repo with Prettier |

## Content

All site content (projects, experience, skills, links) lives in [`data/olafenwa.ts`](data/olafenwa.ts).

- Replace `public/resume.pdf` to update the public resume.
- Each project needs a unique `slug` for its case study at `/work/<slug>`. Set `hidden: true` to exclude a project from the site, navigation, previews and sitemap.
- Set `featured: true` and provide `images` for a homepage feature. The first screenshot is the cover. Other visible projects remain accessible through the sidebar and case-study navigation.
- Store screenshots in `public/projects/` and include `src`, `alt`, `width` and `height` for each image. Check screenshots for private data before publishing.
- Use `details` for case-study highlights: describe the problem, the engineering choice and what it changed.

## Deployment

Deployed on Vercel: [olafenwa.vercel.app](https://olafenwa.vercel.app). CI runs lint and build on every push via GitHub Actions.
