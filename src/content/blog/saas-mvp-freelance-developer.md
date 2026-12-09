To build a SaaS MVP with a freelance developer, pick one job your product does for one type of user, and build only the path that gets that job done. Everything else waits until somebody has used it.

The difficult part is deciding what to leave out. Here is a way to do that, with examples from products I've built.

## Find the one path

Finish this sentence: "A ___ can ___ and gets ___."

For [Sniplink](/work/sniplink), a URL shortener I built, it would be: "A marketer can shorten a link and gets click numbers." That gives four pieces: create a link, redirect quickly, record the click, show the count. Teams, custom domains and exports aren't in the sentence, so they aren't in the first version.

If your sentence needs an "and also", you have two products. Choose one.

## Sort every feature into three lists

| Build now | Do by hand | Later |
| --- | --- | --- |
| The one path | Onboarding calls | Teams and roles |
| Sign-up and login | Refunds | [Mobile app](/d/pwa-vs-native-app) |
| Taking payment, if you charge from day one | Monthly reports | Public API |
| Basic error tracking | Support by email | Multiple languages |

The middle column saves the most money. If ten customers need a monthly report, make it in a spreadsheet. You'll learn what they want in it before paying anyone to automate it.

## Build in slices you can use

Avoid plans that go "all the database, then all the backend, then all the screens". You can't test anything until the end.

Ask for complete slices instead. [ClipFlow](/work/clipflow), my tool for YouTube creators, is built this way. Login came first, then connecting a YouTube account, then uploading and publishing a video. Automatic chapters and thumbnails come after that. The product could already publish a video before any AI was added to it.

Ordering the work like this also protects you. If money runs out after slice three, you own something that works.

## Don't cut these corners

An MVP can be small, but it can't be careless with other people's data.

- **Login:** use a proven library or service. Never store plain passwords.
- **Permissions:** check on the server that each user can only open their own records. The [security checklist](/d/web-app-security-checklist) has a test you can run.
- **Payments:** let a provider handle card details, and [handle its webhooks properly](/d/stripe-webhook-integration-checklist). For subscriptions, decide [the billing rules](/d/saas-subscription-billing-checklist) first.
- **Backups:** switch on automatic database backups and test a restore once.
- **Error tracking:** hear about failures before customers tell you.

It's fine to skip dark mode, animations, a settings page and an admin panel nobody has asked for.

## Choose boring technology

For most products, one web framework, one PostgreSQL database and one hosting provider is enough. Add a queue when something takes too long to finish while the user waits, such as video processing. Microservices and Kubernetes solve problems you don't have yet, and you would pay for them every month.

Common tools also make it easier for the next developer to take over.

## What it might cost

It depends on the path, so ask for hours per slice. The arithmetic is simple: at the $20–$52 an hour [Second Talent reports](https://www.secondtalent.com/cost-to-hire/india/) for mid-level full stack freelancers in India, a 200-hour MVP comes to $4,000–$10,400. Change the hours to match your own estimate, or get a range from the [cost calculator](/cost-calculator).

Keep some of the budget back, perhaps a quarter, for the month after launch. That's when you find out what to fix.

## A realistic first month

1. **Week 1:** Agree on the path, sketch the screens, set up hosting in your accounts.
2. **Week 2:** Login and the first half of the path, on a private link.
3. **Week 3:** Finish the path. Watch two real users try it without helping them.
4. **Week 4:** Fix what confused them, then decide whether to add payment or invite more people.

Some products need longer, and [these web app timelines](/d/how-long-does-it-take-to-build-a-web-app) show why. If four weeks can't produce anything a person can use, the path is still too wide.

Ready to start? Put your sentence at the top of a [project brief](/d/website-project-brief-template).
