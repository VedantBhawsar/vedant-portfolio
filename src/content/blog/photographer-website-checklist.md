A photographer's website has one job: help the right person feel sure enough to contact you. That takes fewer photos than you think, a page for each type of shoot, and an enquiry form short enough to fill in on a phone.

I've built two photography websites, [Keepsake](https://photographers-portfolio-nine.vercel.app/) and [Saffron Studio](https://saffron-studio.vercel.app/). Both are design concepts, so some of the text on them is placeholder copy. This is the checklist behind them.

![Saffron Studio homepage with a wedding under a floral mandap](/projects/saffron.jpg)

## Pages you need

| Page | Its job |
| --- | --- |
| Home | Show your style and what you shoot within five seconds |
| One page per service | Answer "do you do what I need?" |
| Portfolio | Prove it, with a filter by occasion |
| Packages | Filter out people who can't afford you |
| About | Show the person who will be there on the day |
| Contact | Make the next step easy |

Give weddings, maternity and newborn shoots their own pages. A parent looking for newborn photos shouldn't have to scroll past forty weddings. Separate pages also help search, because someone searching for "newborn photographer in Pune" can land on exactly that. Saffron Studio lists eleven kinds of shoot for this reason.

## Choose fewer photos

Aim for 15 to 25 images per category and cut the near-duplicates. Visitors judge you by the weakest picture as well as the best one.

Include one complete story from start to finish. Anyone can have a great single frame. A full day shows that you're consistent, and that is what couples are paying for.

## Make large photos load quickly

Photography sites are often slow because full-size camera files go straight onto the page. The fix is standard:

- Export at around 2,000 pixels on the long edge. Nobody needs 6,000 on a phone.
- Use WebP or AVIF, with JPEG as a fallback.
- Serve [different sizes to different screens](https://developer.mozilla.org/en-US/docs/Web/HTML/Guides/Responsive_images).
- Set the width and height so the page doesn't jump while loading.
- Lazy-load everything below the first screen, but never the main image at the top.

In HTML, one gallery photo looks like this:

```html
<img
  src="/photos/mandap-1200.jpg"
  srcset="/photos/mandap-600.jpg 600w, /photos/mandap-1200.jpg 1200w, /photos/mandap-2000.jpg 2000w"
  sizes="(min-width: 900px) 50vw, 100vw"
  width="1200" height="800" loading="lazy"
  alt="Bride and groom seated under a pink floral mandap" />
```

Test on mobile data. [Google's guideline](https://web.dev/articles/vitals) is for the main content to appear within 2.5 seconds.

## Show a starting price

You don't have to publish a full price list. "Weddings from ₹X" saves you from calls that go nowhere, and it reassures people who assumed you cost more.

Say what is included: hours, number of edited photos, delivery time and travel.

## Keep the enquiry form short

Ask for a name, phone or email, type of shoot, date and a message. Everything else can wait for the call. Add a WhatsApp button too, since many clients in India would rather message than fill in a form.

Then tell people what happens next, such as "I reply within a day". Only promise what you'll actually do.

## Help people find you on Google

- Put the service and city in the page title: "Newborn Photographer in Pune | Your Studio".
- Describe each photo in its alt text instead of leaving it as `DSC_4021`.
- Create a Google Business Profile and ask happy clients for reviews.
- Write short posts about real shoots, and name the venue. Couples search for their venue.

## Before launch

1. Replace every placeholder: name, city, price, phone number.
2. Get permission to show each client's photos, especially those of children.
3. Send yourself an enquiry from a phone.
4. Paste the link into WhatsApp and check the preview image.

Planning your own? Start with the [project brief template](/d/website-project-brief-template), and see [what a freelance developer costs in India](/d/freelance-web-developer-cost-india).
