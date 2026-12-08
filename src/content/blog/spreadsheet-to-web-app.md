Turn a spreadsheet into a web app when people overwrite each other's work, when not everyone should see everything, or when a mistake costs real money. If none of those is true, keep the spreadsheet. It's cheaper and you can change it yourself.

When you do move, don't rebuild the whole workbook. Start with the one job that hurts most.

## Signs you've outgrown it

| What you notice | What it means |
| --- | --- |
| "Who changed this?" | You need a history of edits |
| Files called `orders-final-v3` | You need one source of truth |
| Staff can see salaries or margins | You need permissions |
| The same data typed into three places | You need an integration |
| One person understands the formulas | You have a business risk |
| It takes a minute to open | You need a database |

One of these can often be fixed inside the spreadsheet. Three or more is a good reason to look further.

## Try the cheaper options first

1. **Tidy the spreadsheet.** Protected cells, dropdown lists and a form for data entry solve a surprising amount.
2. **Buy something that exists.** Invoicing, stock, bookings and payroll are solved problems. Adapting to an existing product usually beats building your own.
3. **Use a no-code tool.** This suits simple lists with a few users. Check the price per user at the size you expect to reach.
4. **Build a custom app.** Choose this when the way you work is unusual and is part of why customers pick you.

A developer who never mentions the first three is selling, not advising.

## Find the rules hidden in the cells

The formulas are the easy part. The expensive part is everything people know and never wrote down: yellow rows are on hold, Mrs Shah gets 10% off, anything over ₹50,000 needs a call to the owner.

Sit beside the person who uses the sheet and watch one full day of work. Write down:

- Every colour and what it means
- Every "except when"
- Every time they leave the sheet to check something
- Who asks them for what, and how often

That list is most of your specification. Put it in a [project brief](/d/website-project-brief-template).

## A worked example

Imagine a furniture workshop that tracks orders in one large sheet. The owner's biggest problem is customers phoning to ask where their order is.

| Version one | Leave in the spreadsheet |
| --- | --- |
| List of orders with a status | Supplier prices |
| Staff update the status on a phone | Profit calculations |
| Customer opens a link to see progress | Monthly reports |
| History of who changed what | Staff rota |
| Export to a spreadsheet | Everything else |

It has four screens or so, it solves the phone calls, and the owner still has the workbook they trust for the rest.

The export button matters. People accept a new system more easily when they know they can get their data out.

## Moving the data

Data takes longer than people expect. The same customer appears as "Raj Traders", "Raj traders " and "RAJ TRDRS". Dates are in two formats. Phone numbers have lost their first zero.

1. Decide how much history you need. Often it's open orders plus one year.
2. Clean the data in the spreadsheet, where you can see it.
3. Do a trial import and compare totals: number of orders, amount outstanding.
4. Fix the import and repeat until the totals match.
5. On the day of the switch, make the old sheet read-only. Don't delete it.

Avoid running both systems for long. People will update one and forget the other. A week or two on a few real orders is a fair test.

## What drives the cost

- **Number of roles.** Owner and staff is simple. Six roles with different rights isn't.
- **Calculations.** Each pricing rule needs building and checking against real examples.
- **Connections.** Accounting software, WhatsApp and payments each add work.
- **Offline use.** Working without a signal, such as in a warehouse, adds a lot. Ask for it only if you need it.

Ask for an estimate in hours per feature, as shown in the [cost guide](/d/freelance-web-developer-cost-india).

## Your next step

Finish this sentence: "If the app did only one thing, it would stop us from ___." Build that first, use it for a month, then decide what to move next.
