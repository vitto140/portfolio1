# Portfolio

I'm Vittoria Romano, a web development student at Howest. This is my portfolio, built as a garden: my works are doors in a hedge, my passions are polaroids on a washing line, and at night the garden turns dark.

Live: https://vitto140.github.io/portfolio1/

## Stack

- [Astro](https://astro.build/) 7, built as a static site: no server, no client framework
- [GSAP](https://gsap.com/) for the animations, only with `prefers-reduced-motion: no-preference`
- The Web Audio API for the sounds, off until the visitor turns them on
- Plain CSS with custom properties, no CSS framework

## Run it

Needs Node 22.22 or newer.

```sh
npm install
npm run dev       # dev server at http://localhost:4321/portfolio1/
npm run build     # builds the site into dist/
npm run preview   # serves the built site from dist/
```

## Content

The content lives in content collections, checked by the schemas in `src/content.config.js`:

| Collection | Where | Format |
| --- | --- | --- |
| works | `src/data/works/` | one Markdown file per work, covers in `images/` |
| passions | `src/data/passions/` | one Markdown file per passion, covers in `images/` |
| socials | `src/data/socials.json` | one JSON array |
| skills | `src/data/skills.json` | one JSON array |

## Deploy

Every push to `main` runs `.github/workflows/deploy.yml`, which builds the site with GitHub Actions and deploys it to GitHub Pages.

Built for the WEB 3 course, one milestone at a time. Want to talk? The email link is at the bottom of every page.
