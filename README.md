# Vedant Bhavsar — Portfolio

React 19, Vite, TypeScript and Tailwind CSS v4, with Bun as the package manager.
Motion handles reveals and parallax; Lenis handles smooth scrolling.

```bash
bun install
bun run dev      # http://localhost:5173
bun run build    # production build in dist/
bun run preview  # serve the build
```

## Editing content

All copy, links and media URLs are in `src/data/content.ts`.
A link left as `#` renders as plain text.

Light and dark colors are tokens at the top of `src/index.css`.

Stock media comes from Unsplash and Pexels and is hotlinked. Replace it
with your own project screenshots when you have them.

## Blog

Posts are served at `/d/<slug>` as static HTML. To add one:

1. Add an entry to `src/data/posts.ts`.
2. Write the body in `src/content/blog/<slug>.md`.
3. Run `node scripts/og-images.mjs` to create its share image (needs Google Chrome).

Set `unlisted: true` on a post to keep it off the homepage and `/d`. It is still
published and in the sitemap. Link to it from a related post so search engines
can reach it.

The build generates the pages, structured data and `sitemap.xml`.
