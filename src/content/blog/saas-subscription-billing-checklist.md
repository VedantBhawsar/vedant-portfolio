Subscription billing looks like one feature and turns out to be ten: trials, upgrades, downgrades, failed cards, taxes, invoices, cancellations and refunds. Most SaaS billing problems come from deciding these rules during development instead of before it.

This checklist covers the decisions to make, what to build versus buy, and how to test it. I've built subscription billing with Stripe in [Sniplink](https://github.com/VedantBhawsar/Sniplink) and for client products, and the same questions come up every time.

## Decide the rules first

Write one line for each of these before anyone writes code:

| Question | Example answer |
| --- | --- |
| Is there a free trial? Card required? | 14 days, no card |
| What happens when the trial ends? | Account becomes read-only until they pay |
| Monthly, yearly or both? | Both, yearly is two months free |
| Upgrade mid-month? | Immediately, charge the difference |
| Downgrade mid-month? | At the end of the current period |
| Card fails? | Retry, email the customer, lock after 14 days |
| Cancel? | Access until the end of the paid period |
| Refunds? | Within 7 days of the first payment only |
| Taxes? | GST for Indian customers, invoice shows it |

Each answer changes the code. Changing them after launch means migrating existing customers too.

## Build or buy the billing logic

You almost never want to write billing logic yourself. Billing providers handle the hard parts:

- **Stripe Billing** charges [0.7% of billing volume](https://stripe.com/billing/pricing) on pay-as-you-go, on top of payment fees. It handles plans, proration, invoices and retries. Note that new Stripe accounts in India are [invite-only](/d/razorpay-integration-checklist).
- **Razorpay Subscriptions** and similar Indian providers cover recurring payments for Indian customers, including UPI AutoPay.
- **Merchant-of-record services** such as Paddle or Lemon Squeezy sell on your behalf and handle sales tax globally, for a higher fee. Worth considering if you sell to many countries.

Your app still needs to know who has paid for what. The provider tells you through webhooks.

## Keep your database in step

The provider is the source of truth for payments. Your database decides access. They stay in step through webhooks, so this part needs care:

1. Store the provider's customer and subscription IDs against each account.
2. Update access from webhook events, not from the "thank you" page.
3. Handle duplicate and out-of-order events. The [Stripe webhook checklist](/d/stripe-webhook-integration-checklist) explains how.
4. Run a daily job that compares active subscriptions with your database and flags differences.

## Plan for failed payments

Cards expire, limits are hit, banks decline. Stripe's [Smart Retries](https://docs.stripe.com/billing/revenue-recovery/smart-retries) by default retry a failed payment up to eight times within two weeks, choosing the timing automatically.

You still decide what the customer experiences:

- An email on the first failure, with a link to update the card
- A banner inside the app
- A clear date when access will be restricted
- What restricted means: read-only is kinder than deleting data

## Give customers self-service

A billing page where customers can update cards, download invoices, switch plans and cancel saves a lot of support email. Stripe's customer portal, for example, does this without custom screens.

Making cancellation hard tends to cost more in chargebacks and complaints than it saves.

## Test these before launch

1. Trial ends with no card.
2. Upgrade halfway through a month. Check the charge.
3. Downgrade, then confirm nothing changes until the period ends.
4. Card fails, then the customer updates it. Access returns.
5. Cancel, then resubscribe.
6. A webhook arrives twice.
7. Refund. Access changes as your rules say.

Use the provider's test cards and test clocks, which let you fast-forward time without waiting a month.

## Questions to ask your developer

- Where is "has this customer paid" decided?
- What happens if our server misses a webhook?
- How do we change prices for new customers without changing them for existing ones?
- Can I see a test where a card fails and recovers?

If you're building the whole product, start with the [SaaS MVP guide](/d/saas-mvp-freelance-developer). Billing can often wait until version two if early customers pay by invoice.
