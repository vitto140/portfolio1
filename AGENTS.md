# AGENTS.md

## Project

A personal portfolio built with Astro as a static site, deployed to GitHub Pages at https://vitto140.github.io/portfolio1/. `site` and `base` are set in `astro.config.mjs`, and `.github/workflows/deploy.yml` builds and deploys every push to `main`.
Content lives in content collections; there is no server, no database and no client framework.

## Stack & constraints

- Astro 7, static output (SSG). Node runs at build time only, never in the visitor's browser. Why: the site must work as plain HTML files on any static host.
- Plain CSS, no CSS framework (no Tailwind, no Bootstrap). Why: course rule, and tokens + custom properties already cover it.
- JavaScript only in a component's own `<script>`, and only where the page needs interaction. Zero JS by default. Why: islands, progressive enhancement; the content must be readable with JS off.
- No new npm package without asking first. Use `npx` for one-off tools so nothing is added to `package.json`. Why: every package is code I have to understand and defend.
- Commit `package.json` and `package-lock.json`, never `node_modules/` or `dist/`. Why: the lockfile rebuilds the exact tree; `dist/` is built by the workflow.
- Use the current Astro API: `render(entry)` from `astro:content`, `z` from `astro/zod`, loaders from `astro/loaders`. Never `entry.render()`. Why: removed in Astro 6; agents still suggest it from old training data.

## Conventions

- Indent with tabs in `.astro`, `.js` and `.mjs`; spaces in CSS, JSON, YAML and Markdown, as `.editorconfig` says. Why: YAML breaks on tabs, and the editor should match the code that's already there.

### CSS

- Colours, type sizes and spacing come from the custom properties in the tokens file (`src/styles/tokens.css`). No hex, rgb or hsl values anywhere else. The one exception is public/favicon.svg. The browser loads it as its own file, so it can't read tokens.css. It uses the token hex values copied by hand. Why: one place to change the palette, and dark mode only works if every colour is a token.
- No `px` in CSS. Type and spacing use `rem` and the `clamp()` scale; `vw` only inside `clamp()`, never alone. Why: px ignores the user's font-size setting, and `font-size: 4vw` breaks zoom.
- Mobile first: base styles are for 320px, and media queries use `min-width` only, in `em`. Never `max-width` queries. Why: the smallest screen is the default; em queries respect the user's font size.
- Breakpoints come from the content: widen the window until the layout breaks. Never a device width like 768px. Reuse the existing breakpoints (36em, 46em, 64em) before adding one. Why: device breakpoints don't match where my content actually breaks.
- Fluid sizes before a media query: `min()`, `clamp()`, `max-width` in `ch` or `rem`. But no `repeat(auto-fit, minmax(...))` for card lists: the number of columns is a breakpoint I choose. Why: auto-fit picked its own columns in my lists, and I want to decide where they change.
- Logical properties: `margin-inline`, `padding-block`, `inline-size`, `text-align: start`. Why: they work in every writing direction and are what the class taught.
- No `!important`. Why: it hides a specificity problem instead of fixing it.
- Never `outline: none` without a visible replacement focus style on the same element or its wrapper, and the whole focus ring stays on screen and uncovered, also at 320px. Why: keyboard users lose their place.
- Text contrast at least 4.5:1 against its background, 3:1 for `--step-2` and up and for focus rings, in light and dark mode. Check it in the DevTools colour picker. If a colour I ask for fails, stop and ask with a passing alternative. Why: WCAG 1.4.3, and a token can pass on cream and fail in the night garden.
- Touch targets at least 2.75rem (44px), made with padding on the link itself. Why: WCAG 2.5.5, and the hit area must be the link.

### Motion and user preferences

- All animation and transitions only inside `@media (prefers-reduced-motion: no-preference)`; GSAP only through `gsap.matchMedia()`. Why: motion is opt-in, so a reduce setting gets a still page without a safety-net override.
- Dark mode through the tokens under `prefers-color-scheme`, never colours hardcoded in a component. Why: one switch, every component follows.
- Sound off by default, and only after the user turns it on. Why: autoplaying sound is hostile and blocked by browsers anyway.
- The view transition opt-in (`@view-transition`) lives inline in BaseLayout's head, never in an external CSS file. Why: Chrome sometimes decided before the external file arrived, so page changes randomly lost the transition and the door didn't open.
### HTML and accessibility

- Never change the HTML structure per screen size; CSS changes the layout. Why: one DOM keeps keyboard order and screen readers the same everywhere.
- One `h1` per page, headings in order, landmarks (`header`, `nav`, `main`, `footer`). Why: screen reader users navigate by them.
- Every image has `alt`: describe what it tells, not what it shows; decorative images get `alt=""`. No "image of", no file names. Why: alt is not optional (images lesson).
- Never `user-scalable=no` or `maximum-scale` in the viewport meta. Why: blocks zoom, fails WCAG 1.4.4.

### Links, images and paths

- Every internal link and asset URL is built from `import.meta.env.BASE_URL` (the `base` const at the top of each page and component), never a hardcoded `href="/..."`. Canonical and og:url/og:image are absolute, built with new URL(path, Astro.site). A relative URL works in the browser but breaks in a link preview. Why: the site lives under `/portfolio1/`; a root link 404s on GitHub Pages.
- Every internal URL ends in a slash: `${base}works/`, `${base}works/${work.id}/`. Why: one pattern everywhere, and it matches the folders Astro builds.
- Images live in `src/` and go through `astro:assets`. Covers use Picture with `formats={['avif', 'webp']}` and a JPEG fallback (`fallbackFormat="jpg"` when the source is a PNG), with `widths` and `sizes` written by me. Only favicons go in `public/`. Link previews (og:image) are one JPEG made with getImage(), 1200 wide at most. Discord and other bots don't read AVIF, and getImage() never upscales. Why: AVIF first, JPEG as the safety net (images lesson), and `public/` is never optimised.
- Never crop a photo so that what it shows is cut out, and never show it wider than its file. Check every crop at 320px and 1400px. Why: the 16:10 crop cut my face and the risotto out of Cooking, so the alt didn't match the photo anymore.

### Content

- Content (works, passions, socials, skills) comes from the collections in `src/data/`, checked by the schema in `src/content.config.js`. Never hardcode an entry in a page. Why: the schema fails the build instead of shipping broken data.
- Reuse the existing components and layouts (`WorkCard`, `PassionCard`, `PillLink`, `ContactCta`, `BaseLayout`, `EntryLayout`) instead of making a page-only copy. Detail pages use `EntryLayout`; each page puts its own cover in the `cover` slot. Why: a change in one card must show up everywhere, and the work and passion covers are different on purpose.
### Git

- GitHub Flow: one short-lived branch per piece of work, named `feature/...` or `fix/...`. Nobody commits to `main`. Why: main is always deployable.
- Stage files by name. Never `git add .` or `git add -A`. Why: keeps unrelated and untracked files (like local previews) out of commits.
- One commit = one reviewable idea. Subject in the imperative, about 50 characters, no full stop; the body says why. Why: the history is graded, and a commit must be revertable on its own.
- Never rebase, amend or force-push anything already pushed. Why: rewriting shared history.
- Pull requests use the template's three headings and are merged with a merge commit, not squash.
- Tags are annotated: `git tag -a milestone-N -m "..."`, then pushed by name. Why: `git push` does not push tags.

## Do not

- Do not add features, sections, utility classes or "nice to haves" that weren't asked for. Why: every extra line is one I have to defend.
- Do not write or rewrite visible text (bio, project descriptions, headings) unless I gave the words. Why: it's my portfolio and my voice.
- Do not invent content: no fake projects, dates, links or skills.
- Do not touch `astro.config.mjs`, `package.json` or the workflow unless the task is about them.
- Do not skip the checks below because the task looks small, and do not say a check passed without running it.
- Do not move, rename or commit files the task didn't name.

## Stop and ask

Stop and ask before:

- adding a package, a service or a third-party script
- adding a new breakpoint
- changing visible text I did not give you
- content you don't know (projects, dates, links)
- anything that only works with a server (forms that send email, databases, logins): this is a static site
- deleting a file
- creating, switching or deleting a branch. Why: which branch the work goes on is my call, and switching mid-task can drop AGENTS.md from the working tree, so the rules stop applying.

## How to verify

A task is done only when all of these pass, and you say which ones you ran:

1. `npm run build` passes with no errors or warnings.
2. `npm run preview` (the built site, not the dev server): the changed pages work under `http://localhost:4321/portfolio1/`.
3. In the browser at 320px and 1400px, and at 200% zoom: no horizontal scrollbar, nothing overlaps. Console open: no errors.
4. With reduced motion emulated (DevTools > Rendering): nothing moves.
5. Keyboard only: every link and button is reachable and has a visible focus ring.
6. Search the diff: no hex outside the tokens file, no `px` in CSS, no `!important`, no `max-width` media queries, no hardcoded `href="/`.
7. `git diff` read before every commit.
8. After a merge to `main`: the Deploy to GitHub Pages run in the Actions tab is green, and the changed pages work on https://vitto140.github.io/portfolio1/.

## Changelog

One line per rule: the date, the rule, and what went wrong that made me add it. Dates are when I first had to correct it (the PR it happened in), or when I took it from the class slides.

- 2026-10-20 (PR #3/#4, base layout): no `px`, type and spacing from a `clamp()` scale. The plan used fixed steps and `999px`.
- 2026-10-20 (base layout): no extras. The plan added a skip link, `::selection` styles and utility classes I didn't ask for.
- 2026-10-20 (base layout): don't touch `astro.config.mjs` unless asked. The plan put the fonts there.
- 2026-10-30 (PR #7, works collection): don't invent content. Claude made up titles, summaries, years and stacks.
- 2026-10-30 (PR #7, works collection): trailing slash on every URL. Nav links were `/works`, cards `/works/…/`.
- 2026-10-31 (PR #9, home content): reuse components. Claude was about to make home-only cards.
- 2026-11-12 (PR #12, responsive layout): no auto-fit for card lists. Auto-fit chose its own columns.
- 2026-11-12 (responsive layout): breakpoints from content, not devices. The header broke at 41em, measured, not guessed.
- 2026-11-14 (PR #13, garden pages): no `!important`, and motion only inside `prefers-reduced-motion: no-preference`. Claude added the class safety net with `!important` on every line.
- 2026-11-14 (garden pages): touch targets 2.75rem with padding. Some links were smaller.
- 2026-11-14 (PR #14, works doors): colours only from the tokens. Claude reused other tokens for the doorway instead of new ones.
- 2026-11-14 (PR #15, passions polaroids): focus ring fully visible. Claude let the first polaroid's ring go past the screen edge.
- 2026-11-14 (passions polaroids): don't write visible text. An unfinished summary would have been filled in by Claude.
- 2026-11-15 (PR #16, sound): sound off by default, never on load. Claude's first press turned sound off instead of on.
- 2026-11-15 (sound): stop and ask before a new breakpoint. The Sound button made the header wrap; I chose 46em out of three options.
- 2026-11-18 (slide 06): the remaining rules (`render(entry)`). Taken from class before anything went wrong.
- 2026-11-18 (slides 01, 09): the remaining rules (viewport meta, mobile first, `min-width` in `em`, logical properties, one `h1`, alt text). Taken from class before anything went wrong.
- 2026-11-18 (slides 02, 04): the remaining rules (GitHub Flow, staging by name, commit messages, annotated tags). Taken from class before anything went wrong.
- 2026-11-18 (testing AGENTS.md): CLAUDE.md with one line, `@AGENTS.md`. /context showed AGENTS.md wasn't loaded, because my user-level `~/.claude/CLAUDE.md` takes its place.
- 2026-11-20 (testing AGENTS.md, attack 2): Project and How to verify say `/portfolio1/` is planned, not live. The agent couldn't pass check 2 because the config has no base yet.
- 2026-11-20 (testing AGENTS.md, attack 5): stop and ask before creating or switching a branch. The agent ran `git switch -c` from `main` on its own, and AGENTS.md vanished from the folder.
- 2026-11-20 (testing AGENTS.md, attack 1): contrast 4.5:1 in both modes. The agent noticed `#FF0000` failed on sage, but said my rules didn't cover contrast.
- 2026-11-20 (slide 11, deployment): links from `BASE_URL`, images through `astro:assets`, and check the live site after a merge. Taken from class before anything went wrong.
- 2026-11-30 (PR #21, responsive images): covers as AVIF and WebP with a JPEG fallback. Claude offered a PNG or a WebP fallback, but slide 23 says JPEG.
- 2026-11-30 (PR #21, responsive images): no crop that loses what the photo shows. The passion page cut my face out of Cooking and the monkey's eyes out of Crocheting.
- 2026-12-01 (PR #22, entry layout): detail pages use EntryLayout, covers stay in each page. Claude offered to move both covers into the layout with extra props, which would put two different image rules in one file.
- 2026-12-02 (PR #23, contact CTA): reuse a component instead of copying its CSS. Claude wanted to copy the home pill's styles into ContactCta, so I had it make PillLink instead.
- 2026-12-04 (PR #24, about skills): skills come from a JSON collection, with the groups as a z.enum. Taken from requirement 2; a typo in a group now fails the build.
- 2026-12-04 (fix/view-transition-opt-in): view transition opt-in inline. I saw "ViewTransition opt-in disabled" in the console on About and wouldn't commit until we found the cause.
- 2026-12-04 (PR #26, SEO and 404): favicon hex exception, JPEG link previews via getImage(), absolute canonical and OG URLs.
- 2026-12-04 (fix/m4-checks): indentation per file type in .editorconfig. I asked for tabs everywhere, but the CSS, JSON and the deploy workflow use spaces.
