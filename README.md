# jeanvidalnunes.dev

Personal site for **Jean Nunes** — a connection hub (not a classic multi-theme resume page): selected cases, writing from Dev.to, experience, and skills in a two-column workspace UI.

Live: [jeanvidalnunes.dev](https://jeanvidalnunes.dev)

## Stack

- [Next.js](https://nextjs.org/) 13 (Pages Router)
- React 18
- Tailwind CSS
- [pnpm](https://pnpm.io/)
- Node **22.x** (see `package.json` `engines`)

## Run locally

```bash
pnpm install
pnpm dev
```

Then open [http://localhost:3000](http://localhost:3000).

Production-style preview:

```bash
pnpm build
pnpm start
```

## Project layout (high level)

| Path | Role |
| --- | --- |
| `pages/index.js` | Homepage — loads Dev.to posts and renders the Workspace |
| `components/Workspace/` | Two-column UI (nav + detail panel, theme + locale) |
| `data/profile.js` | Shared identity / links |
| `data/i18n.js` | EN / PT copy for the workspace |
| `hooks/blog/` | Dev.to fetch helpers |
| `public/images/` | Profile photo and assets |
| `public/assets/` | CV PDF |

## Features

- Left column: About, Cases, Writing, Experience, Skills & education
- Right panel: detail view (sticky header, resize, Esc / × to close)
- Language toggle (EN default / PT) and light / dark theme (persisted in `localStorage`)
- Writing: article body from Dev.to API, with a discreet link to the original post

## Historical README

The previous site README (themed resume, Blue/Green/Dark previews, older npm/Vercel notes) is preserved at:

[`docs/archive/README-resume-themes.md`](docs/archive/README-resume-themes.md)

## Author

**Jean Vidal** — [LinkedIn](https://www.linkedin.com/in/jvidalnunes/)

## License

See [LICENSE.md](LICENSE.md) if present in the repo.
