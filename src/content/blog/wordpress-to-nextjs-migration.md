Move from WordPress to Next.js when your site has become a product: logins, dashboards, custom logic, or performance problems that plugins can't fix. Stay on WordPress when the site is mostly pages and posts that non-technical people edit every week. WordPress powers [about 38% of all websites](https://w3techs.com/technologies/details/cm-wordpress) for good reasons.

This guide helps you decide, and covers how to migrate without losing your search traffic.

## Should you move?

| Situation | Recommendation |
| --- | --- |
| Marketing site, editors publish weekly | Stay on WordPress, tidy it up |
| Slow because of a heavy theme and plugins | Try a lighter theme first |
| Security scares from outdated plugins | Maintain it properly, or move |
| Need logins, dashboards or custom workflows | Move, or add an app alongside |
| Developers spend more time fighting plugins than building | Move |
| Blog plus a separate SaaS app | Keep the blog, build the app in Next.js |

Often the right answer is "both". Your marketing site and blog stay in WordPress, and the product lives on `app.yourdomain.com` in Next.js.

## Three ways to do it

**1. Full rebuild.** Pages are rebuilt in Next.js, content moves to Markdown files or a new CMS, and WordPress is switched off. Simplest to run afterwards, but editors need a new way to publish.

**2. Headless WordPress.** WordPress stays as the editing tool, and Next.js shows the content on the public site. Editors keep what they know. You maintain two systems.

**3. Headless CMS.** Content moves to a service built for this, such as Sanity, Contentful or Payload, and Next.js displays it. Good editing experience, plus a monthly fee for most hosted options.

| | Full rebuild | Headless WordPress | Headless CMS |
| --- | --- | --- | --- |
| Editors keep WordPress | No | Yes | No |
| Systems to maintain | One | Two | Two |
| Best for | Few editors, mostly developer-updated | Large existing editorial team | New editorial setup |

## Protect your search traffic

This is where migrations go wrong. Before anything else, follow the [website redesign SEO checklist](/d/website-redesign-seo-checklist). The key points:

- **Keep URLs where you can.** WordPress addresses such as `/2021/05/post-name/` can be reproduced in Next.js.
- **Redirect the rest permanently,** one old URL to one new URL.
- **Move everything that ranks:** titles, descriptions, headings, image alt text and structured data.
- **Don't forget the extras:** category pages, author pages, RSS feeds and image URLs that other sites link to.

## Moving the content

1. Export posts and pages through the WordPress REST API or the built-in export.
2. Convert content to the new format. Shortcodes and page-builder layouts don't convert cleanly and usually need fixing by hand.
3. Download images, compress them, and update links.
4. Check every page against the old site before launch.

Budget most of the effort for step 2 if the site was built with a page builder.

## What you gain and what you lose

**Gain:** speed, because pages can be served as static HTML. Security, because there's no admin login exposed on the public site. Freedom to build custom features properly.

**Lose:** the plugin ecosystem. Contact forms, SEO plugins, galleries and booking tools each need a replacement or a small custom build. List every plugin you use and decide what replaces it.

## Hosting afterwards

A Next.js site can run on Vercel, on your own server with Node.js, or partly as static files. See [where to host a web app](/d/where-to-host-a-web-app) for the trade-offs.

## Questions to ask your developer

- Which option do you recommend, and why for us specifically?
- How will editors publish after the move?
- What happens to each plugin we use?
- Can I see the redirect map?
- How will we know traffic hasn't dropped?

Then find the right person with [hiring a freelance Next.js developer](/d/hire-freelance-nextjs-developer).
