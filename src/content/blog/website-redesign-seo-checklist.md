The biggest risk in a website redesign is losing the Google traffic you already have. It usually happens for one reason: page addresses change, and nobody redirects the old ones. This checklist covers what to do before, during and after launch so a redesign improves your search traffic instead of resetting it.

## Before: record what you have

You can't protect what you haven't written down.

1. **Export every URL.** From your sitemap, your CMS, or a crawler such as Screaming Frog's free version.
2. **Find the pages that matter.** In Google Search Console, export the pages with the most clicks over the last 12 months. In analytics, note the pages that bring enquiries or sales.
3. **Save titles and descriptions** for those pages.
4. **Note pages other sites link to.** Search Console's Links report shows them.
5. **Take a speed baseline.** Run your main pages through PageSpeed Insights so you can compare after launch.

Keep all of this in one spreadsheet. It becomes your redirect map.

## Build the redirect map

For every old URL, write the new one:

| Old URL | New URL | Note |
| --- | --- | --- |
| `/services.php` | `/services` | Same page, new address |
| `/our-team` | `/about` | Merged into About |
| `/blog/2019/summer-offer` | `/offers` | Outdated, nearest equivalent |
| `/contact-us` | `/contact-us` | Unchanged |

Rules:

- **Use permanent redirects** (301 or 308). Google treats [permanent redirects](https://developers.google.com/search/docs/crawling-indexing/301-redirects) as a sign that the new page should show in search results. Temporary ones keep the old page showing.
- **Redirect to the closest match,** not everything to the homepage. Mass redirects to the homepage are usually treated like missing pages.
- **Avoid chains.** Old page to new page in one step, not via two others.
- **Keep them for a long time.** Google's [site move guidance](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes) says generally at least a year, and longer is better for visitors following old links.

The easiest redirect is the one you don't need. If an address is fine, keep it.

## During: protect the content

- **Don't delete pages that get traffic** just because they're old. Update them instead.
- **Keep the words that rank.** A beautiful page with half the text may lose the searches the old page answered.
- **Keep titles and headings close** on your top pages, unless you have a reason to change them.
- **Give every page a unique title and description.**
- **Check structured data,** such as business details, reviews and FAQs, still exists.
- **Build on a staging site** that search engines can't index, and keep it blocked.

## Launch day

1. Put the redirects live at the same moment as the new site.
2. **Remove the staging block.** Check `/robots.txt` doesn't contain `Disallow: /`, and pages don't carry a `noindex` tag. This mistake is very common, and it can remove a whole site from Google.
3. Test 20 old URLs from your list, including the top ten by traffic.
4. Submit the new sitemap in Search Console.
5. Check that forms, phone links and tracking still work.

## After: watch for four to eight weeks

- **Search Console Pages report:** look for new "Not found (404)" errors and fix them with redirects.
- **Clicks on your top pages,** compared with the same weeks last year.
- **Speed** on the same pages you measured before. See [why is my website slow](/d/why-is-my-website-slow).
- **Enquiries and sales,** which matter more than traffic.

Some movement in rankings is normal for a few weeks after a big change. A steady fall on pages that lost their redirect isn't. Fix it quickly.

## Questions to ask your developer or agency

- Will any URLs change? Can I see the redirect map?
- How will the staging site be kept out of Google?
- Who checks `robots.txt` and `noindex` on launch day?
- How will we measure whether the redesign helped?

If they haven't thought about redirects, the redesign isn't ready to quote. If you're moving off WordPress at the same time, read [WordPress to Next.js migration](/d/wordpress-to-nextjs-migration) as well, and confirm the [handover checklist](/d/website-handover-checklist) before the final payment.
