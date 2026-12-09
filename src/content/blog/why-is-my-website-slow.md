Most slow websites are slow for one of four reasons: images that are far too large, too much JavaScript, a slow server, or third-party scripts such as chat widgets and trackers. You can find out which one is yours in about ten minutes, without being a developer.

## Measure it properly

Open [PageSpeed Insights](https://pagespeed.web.dev/), enter your address, and look at the top section first. If it shows "real user" data, that's how actual visitors experienced your site over the last few weeks. The score lower down is a lab test, useful for finding causes but not the final word.

Google's [Core Web Vitals](https://web.dev/articles/vitals) are the three numbers that matter most. A page is rated good when 75% of visits meet these:

| Measure | What it means | Good |
| --- | --- | --- |
| Largest Contentful Paint (LCP) | How long until the main content appears | 2.5 seconds or less |
| Interaction to Next Paint (INP) | How quickly the page responds to taps and clicks | 200 milliseconds or less |
| Cumulative Layout Shift (CLS) | How much things jump around while loading | 0.1 or less |

Check mobile, not desktop. Most visitors are on phones, and phones are where sites struggle.

## Does it affect Google rankings?

Google [highly recommends](https://developers.google.com/search/docs/appearance/core-web-vitals) good Core Web Vitals and says they align with what its ranking systems reward. They're one signal among many, so a fast page with poor content won't rank. But speed affects every visitor, and slow pages lose enquiries whatever Google thinks.

## The usual causes

**1. Oversized images.** A 4 MB photo straight from a camera, shown in a box 400 pixels wide. This is the most common cause on small business sites. The fix is resizing, a modern format such as WebP or AVIF, and serving [different sizes to different screens](https://developer.mozilla.org/en-US/docs/Web/HTML/Guides/Responsive_images).

**2. Too much JavaScript.** Page builders, sliders and large libraries can make a simple page download megabytes of code before it responds. This usually shows as poor INP.

**3. A slow server.** If "Time to First Byte" in the report is over a second, the server is slow before anything else starts. Cheap shared hosting, no caching, or slow database queries.

**4. Third-party scripts.** Chat widgets, heatmaps, multiple analytics tools and embedded videos each add weight. They're easy to add and rarely removed.

**5. Fonts and layout shift.** Web fonts that load late, and images without set dimensions, cause text and buttons to jump.

## Quick checks you can do yourself

1. In the PageSpeed report, open "Largest Contentful Paint element". It tells you which image or text block is slow.
2. Under "Diagnostics", look for "Properly size images" and "Reduce unused JavaScript". The estimated savings show the size of the problem.
3. List every script and widget on your site. For each one, ask: who looks at its data, and when did they last do so?
4. Test your hosting. If a page with almost nothing on it is still slow, the server is the problem.

## What fixes usually cost

| Fix | Effort |
| --- | --- |
| Compress and resize images | Hours |
| Remove unused plugins and scripts | Hours, plus testing |
| Add caching or a CDN | Hours to a day |
| Better hosting | A day, including the move |
| Reduce JavaScript in a custom app | Days |
| Rebuild a page-builder site | Weeks |

Start with the cheap ones. Images and unused scripts often fix most of the problem on a small site.

## When a rebuild makes sense

If the site is built with a heavy page builder, has dozens of plugins, and every fix breaks something else, a lean rebuild can be cheaper than repeated repairs. Do it with a [redesign checklist](/d/website-redesign-seo-checklist) so you don't lose search traffic.

For the portfolio sites I build, such as [Keepsake](https://photographers-portfolio-nine.vercel.app/), the approach is simple: fewer images per page, each sized properly, and almost no third-party scripts. The [photographer website checklist](/d/photographer-website-checklist) shows the same ideas for an image-heavy site.

## What to ask your developer

- Which of the three Core Web Vitals is failing, on which pages?
- What's the cause, and what will the fix improve, in numbers?
- How will we check it again after the change?
- What will stop it getting slow again? See [website maintenance](/d/website-maintenance-cost).

A good answer names the specific element and the measure. "We'll optimise everything" is not a plan.
