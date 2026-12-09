Before you make the final payment to a web developer, make sure you can log in to your domain, hosting, code and analytics without their help. If you can't, you don't fully control your website yet.

This website handover checklist takes about an hour. It's much easier to do while the developer is still on the project.

## Accounts you should own

For each one, the account should be registered to **your** email address, with the developer invited as a user.

| Account | Why it matters | How to check |
| --- | --- | --- |
| Domain registrar | Whoever controls it controls your website and email | Log in and find the renewal date |
| DNS | Sends visitors and email to the right place | Know which company hosts it |
| Hosting | Runs the site | Log in and see the bill |
| Code repository | Lets another developer take over | Open it in your GitHub or GitLab organisation |
| Database | Holds your customer data | Find the latest backup |
| Payment gateway | Pays your bank account | Confirm the bank details |
| Email sending service | Sends receipts and password resets | Send a test |
| Analytics and Search Console | Holds your traffic history | Confirm you are an owner |

The domain comes first. Hosting can be replaced in a day. Getting back a domain registered in someone else's name can take far longer.

## Documents to ask for

You need a few short pages, not a manual:

- **How to run it:** the steps a new developer follows to start the project on their computer
- **How to deploy it:** how a change reaches the live site, and how to undo one
- **Settings list:** the name and purpose of every secret key, with the values kept in a password manager
- **Services and costs:** everything that bills you, how much and when
- **Known issues:** anything unfinished or fragile

A developer who is open about known issues is doing you a favour.

## Test it yourself

1. Submit every form, and confirm the message arrives, not in spam. If it does, [here's why](/d/transactional-emails-going-to-spam).
2. Make a real payment, then refund it.
3. Reset a password.
4. Change a piece of text yourself, if you were promised that you could.
5. Open the main pages on an iPhone and an Android phone.
6. Visit a page that doesn't exist, and check that the error page helps.
7. Ask the developer to restore a backup to a test copy while you watch.

The last step is the one people skip. Until you've restored a backup, you don't know that it works.

## Check that search engines can find you

- The site isn't blocked. Open `/robots.txt` and make sure it doesn't contain `Disallow: /` under `User-agent: *`. That line is sometimes left over from development.
- `/sitemap.xml` opens and lists your real pages.
- Each page has its own title and description.
- If you replaced an older site, the old addresses redirect to the new pages. The [redesign SEO checklist](/d/website-redesign-seo-checklist) explains how.
- Your sitemap is submitted in Google Search Console.

## Tidy up access

After the handover period:

- Change shared passwords, and turn on two-factor authentication
- Remove access nobody needs
- Replace any secret key that was sent over chat or email
- Keep the developer's contact details, and agree on a rate for small jobs
- Agree on [how to report bugs](/d/how-to-report-a-bug-to-your-developer)

This isn't about distrust. It protects the developer too, because nobody can blame them for something that happens later.

## If the developer has already gone

Work in this order:

1. Find out who the domain is registered to. Search your email for renewal notices.
2. Ask politely for a transfer of the accounts, with a list. Many people will help.
3. Collect invoices and messages that show you paid for the domain and hosting.
4. Contact the registrar or hosting company's support with that evidence.
5. Save a copy of your public pages and images in the meantime.

If the work itself is incomplete, here is [how to rescue an unfinished web project](/d/take-over-unfinished-web-project).

Then put account ownership in your next [contract](/d/freelance-web-development-contract) from the first day, so you never have to do this again.
