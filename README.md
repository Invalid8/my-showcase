# dalgoridim.com

My personal site. Mostly the tools I wanted to exist, the small details inside them, and the odd write-up.

Live at [dalgoridim.com](https://dalgoridim.com).

## What's on it

| Route | What it is |
| --- | --- |
| `/` | Home: who I am and what I'm working on |
| `/work` | Each product, why it exists and what I did on it, with case studies for VScrybe, Baseband, Fillyr and Waysdrop |
| `/crafts` | Interaction details written up with the real code and a live demo: the record player that plays my playlist, ASCII scenes, the drawer, the agent cursor, the count-up, the PIN slip, the tab bar and more |
| `/writing` | Posts, read from the CMS database, with an RSS feed at `/writing/rss.xml` |
| `/resume` | The résumé as a page, plus `public/resume.pdf` |
| `/llms.txt` | A plain-text summary of the site for language models |

Home, Work, Crafts and each case study and craft have their own Open Graph card.

## Stack

- Next.js 16 (App Router, React Compiler) on React 19
- Tailwind CSS 4 and Motion
- MDX for the case studies, and unified, remark and rehype with Shiki for the writing
- Postgres via `pg` for the writing feed
- Biome for linting and formatting
- Deployed on Vercel

## Running it

```bash
cp .env.example .env.local
npm install
npm run dev
```

Then open [localhost:3000](http://localhost:3000).

| Variable | Used for |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical origin for metadata, the sitemap, robots and OG URLs |
| `YOUTUBE_API_KEY` | Loading the public playlist the record player plays |
| `DATABASE_URL` | Read-only connection to the CMS database that holds the writing |

Without `DATABASE_URL` the writing falls back to the entries in `utils/constants.ts`.

## Scripts

| Command | Does |
| --- | --- |
| `npm run dev` | Starts the dev server |
| `npm run build` | Builds for production |
| `npm run lint` | Runs Biome checks |
| `npm run format` | Formats with Biome |
| `npm run resume:pdf [url]` | Prints `/resume` to `public/resume.pdf` with headless Chrome (defaults to the local dev server) |

The PDF isn't regenerated at build time, so rerun `resume:pdf` after editing `content/resume.ts`.

## Where things live

- `content/work/*.mdx` holds the case studies: frontmatter for the name, facts and links, then prose with `<Shot>`, `<Loop>`, `<Pair>` and `<Switch>` figures and fenced code (`file=` and `caption=` in the fence, or `terminal` for terminal output)
- `content/crafts/*.mdx` holds the crafts the same way: frontmatter for the title, blurb, tags, line, intro and `order` (which also sets the craft's number), then prose with `<Demo id="…">` figures for the live pieces, `<Loop>` and fenced code; a new demo's component is registered by id in `app/(site)/crafts/[slug]/page.tsx`
- `content/*.ts` holds the rest of the words: home, now and résumé
- `app/` holds the routes, grouped into `(main)`, `(site)` and `(feed)`
- `components/crafts`, `components/ascii` and `components/shared/MusicPlayer` hold the interactive pieces
- `components/site` and `components/blocks` hold the layout and content blocks
- `public/work` and `public/crafts` hold the recorded loops and images

## Branches

Work happens on `staging`. `master` is what's live.

Built with ♥ by [Daniel Fadamitan](https://dalgoridim.com).
