If your developer has left a web project unfinished, secure your accounts first, then pay a new developer for a short audit. Don't ask anyone for a quote to "finish it" until somebody has run the code.

Unfinished projects often look closer to done than they are. The screens exist, and the parts you can't see may not.

## First, secure what you have

Do this before you argue about money or announce that you're replacing anyone:

1. Log in to the domain, hosting, database and payment accounts. Confirm that the recovery email is yours.
2. Download the code, including its history if it's on GitHub or GitLab.
3. Take a database backup and store it somewhere else.
4. Save the contract, invoices and messages about scope.

Missing some of the logins? The [handover checklist](/d/website-handover-checklist) has steps for when a developer has already gone.

Change passwords and secret keys once the new developer can update the live site. Replacing a key without updating the app that uses it can take your site down.

## Check that you may use the code

Paying for code doesn't always make it yours. Read what your [contract says about ownership](/d/freelance-web-development-contract), and whether ownership depends on a final payment you haven't made. If there's a dispute, speak to a lawyer before building on top of the work.

A calm message often helps: "I'd like to close this properly. Here is what I need, and here is what I'll pay for it." A paid two-hour handover call is usually worth far more than it costs.

## Pay for an audit

An audit is a small, fixed-price job, often one to three days. Ask for written answers to these:

| Question | Why it matters |
| --- | --- |
| Does it run from a clean copy? | If not, part of the project is missing |
| Which features work from start to finish? | Separates real features from screens |
| Is the live site the same as this code? | Sometimes the newest version was never saved |
| Are passwords, payments and permissions safe? | These can't wait |
| How old are the main libraries? | Predicts the upgrade work |
| What would you keep, fix and replace? | Becomes your plan |

Give the auditor read access and a copy of the database with personal details removed. They don't need your live customer data to answer any of this.

## Repair or rebuild?

Many developers prefer their own code to somebody else's, so "we should start again" deserves a second look. Ask for evidence.

**Repair** when the project runs, uses common tools and has a sensible database. Ugly code that works can be improved one piece at a time.

**Rebuild** when nobody can run it, the main framework is abandoned, or the database can't represent what your business does.

**Do both** when one part is rotten. Replace that part and leave the rest alone.

Even in a rebuild, you keep the designs, the content, the data and everything you learned about what users need.

## Finish a smaller version

Take the original feature list and mark each item: works, half-built, not started. Then choose the shortest route to something a customer can use.

Half-built features are a trap. "It's 80% done" makes them feel nearly free, but the remaining part is usually testing, error handling and edge cases. If customers don't need it now, hide it. The method in [scoping an MVP](/d/saas-mvp-freelance-developer) works just as well here.

## How to pay for the rest

Use hourly work with a weekly cap until the surprises stop, then switch to fixed milestones. A developer who offers a fixed price for code they haven't seen is either adding a large buffer or guessing. There is more on this in [fixed price vs hourly](/d/fixed-price-vs-hourly-web-development).

## What to tell the new developer

Send these in your first message:

- What the product does, in two sentences
- What works today and what doesn't, as far as you know
- Which accounts and code you have access to
- Any real deadline, and the reason for it
- Why the last arrangement ended, honestly

That last point saves time. If the cause was slow feedback or a changing scope, a good developer will suggest a way of working that prevents it.

## Make sure it doesn't happen twice

Keep the code in your own account, see a working link every week, and pay per milestone. Then, if somebody leaves, you lose a week or two and not the project.
