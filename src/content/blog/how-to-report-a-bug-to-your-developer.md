A good bug report lets your developer reproduce the problem on the first try. It needs four things: what you did, what you expected, what happened instead, and where you were when it happened. Reports missing any of these lead to back-and-forth messages, and that waiting time often costs more than the fix.

Here's a template you can copy, plus how to capture the details without technical knowledge.

## The template

Copy this into an email, WhatsApp message or your task tracker:

```text
Title: [What broke, in a few words]

Where: [Page address, or app screen]
Device and browser: [e.g. iPhone 13, Safari / Windows laptop, Chrome]
Logged in as: [Which account or role]
When: [Date and approximate time]

Steps:
1.
2.
3.

Expected: [What should have happened]
Actually happened: [What did happen, including any error message, word for word]

How often: [Every time / sometimes / once]
How bad: [Blocking customers / annoying / cosmetic]
Attached: [Screenshot or screen recording]
```

## Write steps someone else can follow

Bad: "The booking page is broken."

Good:

1. Go to `/book` on a phone.
2. Pick Saturday 14 December, 11:00.
3. Fill in the form and tap "Confirm".
4. The button spins forever. No email arrives.

Start from a point anyone can reach, such as the homepage, and include each tap. If you can't make it happen again, say so. Problems that happen "sometimes" are real, and the time they happened helps the developer find them in the logs.

## Capture the evidence

**A screen recording is worth ten screenshots.** Both iPhone and Android have built-in screen recording, and on a computer you can use the tools already in Windows or macOS.

**Copy error messages exactly.** "Something went wrong (code 502)" is very different from "Something went wrong (code 403)".

**Note the time.** Developers can match it to server logs.

**Add the address.** The full URL, copied from the address bar.

**For advanced reports,** open the browser's developer tools (F12 on most computers), click "Console", and screenshot any red text. You don't need to understand it.

## Rate how serious it is

Agree on these levels with your developer so "urgent" means the same thing to both of you:

| Level | Meaning | Example |
| --- | --- | --- |
| Critical | Customers can't pay, log in or use the main feature | Checkout fails for everyone |
| High | Important feature broken, workaround exists | PDF invoices don't download |
| Normal | Something wrong, but not blocking | Wrong date format on one screen |
| Low | Cosmetic | Button misaligned on one phone |

Put response times for each level in your [maintenance agreement](/d/website-maintenance-cost). Calling everything critical makes nothing critical.

## One bug per report

Five problems in one message turn into a conversation nobody can close. Send five short reports instead. Each can be fixed, tested and ticked off separately.

## Bug or change request?

A bug means the product doesn't do what was agreed. A change request means you'd like it to do something different. Both are fine, but they're usually priced differently.

If you're not sure, say so: "I'm not sure if this is a bug or a change, but customers expect X." Your written scope and [acceptance criteria](/d/fixed-price-vs-hourly-web-development) settle the question without an argument.

## What to expect back

A good developer will:

- Confirm they can reproduce it, or ask a specific question
- Give an estimate for anything not obviously small
- Tell you when the fix is on a preview link for you to check
- Close the report once you confirm

Check fixes yourself using your original steps. If it's fixed, say so, because closed loops make the next report faster.

## Use a simple tracker

For anything beyond a small site, keep reports in one shared place: a Trello board, GitHub Issues, Linear or even a shared spreadsheet. WhatsApp threads lose things.

These habits are a big part of working well with a freelancer remotely. For more, see [hiring a freelance developer in India](/d/hire-freelance-developer-india-remotely).
