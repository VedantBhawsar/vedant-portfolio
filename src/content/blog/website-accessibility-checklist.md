An accessible website works for people who use screen readers, navigate by keyboard, zoom their screen, or have low vision or colour blindness. The standard to aim for is WCAG 2.2 at level AA. Most of the work is in decisions made during design and development, so it's far cheaper to get right from the start than to fix later.

This checklist is for business owners commissioning a site. You can test much of it yourself in half an hour.

## Why it matters

- **Customers.** Some of your visitors have a disability, permanent or temporary. A broken experience loses them.
- **Search.** Clear headings, alt text and real links also help search engines understand your pages.
- **The law.** Requirements depend on where you sell. In the EU, the European Accessibility Act has applied since 28 June 2025 to many products and services, including ecommerce. Its reference standard, EN 301 549, currently points to WCAG 2.1 level AA. Other countries have their own rules.

[WCAG 2.2](https://www.w3.org/TR/WCAG22/) is the current version of the Web Content Accessibility Guidelines. A site that meets 2.2 AA will, in practice, also meet 2.1 AA.

## Test it yourself

**1. Use only the keyboard.** Click in the address bar, then press Tab repeatedly. You should be able to reach every link, button and form field, in a sensible order, and always see which one is selected. Press Enter to use it. If you get stuck, or the highlight disappears, that's a problem.

**2. Zoom to 200%.** In your browser, zoom in twice. Text should still fit, nothing should overlap, and you shouldn't have to scroll sideways.

**3. Check contrast.** Light grey text on white is the most common problem. Paste your colours into a contrast checker. Normal text needs a ratio of at least 4.5 to 1.

**4. Turn images off, mentally.** For each image, would someone who can't see it miss information? If so, it needs alt text that gives that information.

**5. Try the forms.** Every field should have a visible label, not just placeholder text that disappears when you type. Errors should say what's wrong and how to fix it.

**6. Watch for motion.** Carousels that move by themselves and animations that can't be paused cause problems for some visitors. Respect the "reduce motion" setting on phones and computers.

## What developers should get right

| Area | What good looks like |
| --- | --- |
| Structure | One `h1` per page, headings in order, real lists and tables |
| Links and buttons | Real `<a>` and `<button>` elements, not clickable boxes |
| Images | Meaningful alt text, or empty alt for decoration |
| Forms | Labels connected to fields, errors announced to screen readers |
| Focus | Always visible, never trapped in a pop-up |
| Language | The page declares its language |
| Video | Captions, and transcripts for audio |
| Touch | Targets large enough to tap |

Component libraries help, but only if they're used properly. A pop-up from a good library can still be made inaccessible by the way it's used.

## Automated tools catch some, not all

Tools such as Lighthouse in Chrome, axe and WAVE find missing alt text, low contrast and unlabelled fields in seconds. They can't tell whether alt text is useful, whether the order makes sense, or whether a screen reader user can actually complete a purchase.

Use automated tools on every page, and a manual keyboard test on your main journeys.

## Avoid overlay widgets

Some products promise accessibility by adding a single script with a toolbar. They don't fix the underlying code, they can interfere with the assistive technology people already use, and they don't make a site compliant. Spend the money on fixing the site.

## Include it in your project

- **Brief:** "The site should meet WCAG 2.2 AA." Put it in the [project brief](/d/website-project-brief-template).
- **Design:** check contrast and focus styles before any code is written.
- **Acceptance:** include a keyboard test in your [acceptance criteria](/d/fixed-price-vs-hourly-web-development).
- **Redesigns:** treat accessibility like SEO, as part of the [redesign checklist](/d/website-redesign-seo-checklist).

## Questions to ask your developer

- Which WCAG level will you build to?
- How do you test with a keyboard and a screen reader?
- Which component library will you use, and how accessible is it?
- What will you check before launch?

A developer who has never thought about keyboard focus will produce a site that fails the first test above. Ask them to show you a past project tested that way.
