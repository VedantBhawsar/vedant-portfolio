A reliable Stripe webhook integration does five things: verifies the signature, saves the event, replies quickly, processes it in the background, and ignores duplicates. Miss one and you eventually get a customer who paid but has no access.

I built [HookScope](https://github.com/VedantBhawsar/HookScope), an open-source tool that receives, verifies and replays webhooks. This checklist comes from that work and from Stripe's own documentation. If you aren't a developer, read the first section and the last one. Selling in India? See the [Razorpay integration checklist](/d/razorpay-integration-checklist).

## What a webhook does, in plain English

When a customer pays, Stripe sends your server a message: "this payment succeeded". That message is a webhook. Your server uses it to unlock the product.

It's tempting to unlock the product when the customer lands on the "thank you" page instead. But people close tabs and lose signal. They would have paid, and your system would never know. The webhook is the dependable signal.

## 1. Verify the signature using the raw body

Your webhook address is public, so anyone can send it a fake "payment succeeded". Stripe signs each message so you can check that it's real.

The usual mistake is letting the web framework parse the JSON first. Stripe needs the [exact raw body](https://docs.stripe.com/webhooks), and any change to it makes verification fail. HookScope has a small plugin whose only purpose is to keep the original bytes.

In Express, it looks like this:

```js
// Register this route before express.json()
app.post('/webhooks/stripe', express.raw({ type: 'application/json' }), async (req, res) => {
  let event
  try {
    event = stripe.webhooks.constructEvent(
      req.body,
      req.headers['stripe-signature'],
      process.env.STRIPE_WEBHOOK_SECRET,
    )
  } catch {
    return res.status(400).send('Invalid signature')
  }

  await saveAndQueue(event) // must finish before we reply
  res.sendStatus(200)
})
```

## 2. Save first, then reply, then work

Stripe asks you to return a success code quickly, before any complex logic. Sending emails and generating invoices inside the request risks a timeout, which Stripe treats as a failure.

So do the minimum: store the event, add a job to a queue, and reply. If storing it fails, return an error so that Stripe tries again. In HookScope, a separate worker then processes each event and makes up to five attempts, waiting longer each time.

## 3. Expect duplicates

Stripe says endpoints might occasionally receive the same event more than once. Without protection, that could mean two licence keys or two welcome emails.

Let the database enforce it, with a unique rule on the event ID:

```sql
CREATE TABLE stripe_events (
  id           text PRIMARY KEY, -- Stripe's event ID, evt_...
  type         text NOT NULL,
  payload      jsonb NOT NULL,
  processed_at timestamptz
);
```

Insert with `ON CONFLICT (id) DO NOTHING`. Checking in code first and inserting afterwards isn't enough, because two copies can arrive at the same moment. Make the job itself safe to repeat too, since a worker can crash halfway through.

## 4. Don't trust the order

Stripe doesn't guarantee that events arrive in the order they happened. "Subscription updated" can arrive before "subscription created".

The simplest defence is to treat the event as a hint that something changed, then fetch the current subscription from Stripe's API and save that.

## 5. Plan for downtime

In live mode, Stripe retries for up to three days. A short outage heals itself if your code is safe to run twice. For longer ones, you need:

- An alert when webhooks start failing
- A way to replay stored events
- A daily job that compares active subscriptions in Stripe with your database

## Events most subscription products need

| Event | What to do |
| --- | --- |
| `checkout.session.completed` | Link the customer to their account |
| `invoice.paid` | Give or extend access |
| `invoice.payment_failed` | Ask the customer to update their card |
| `customer.subscription.updated` | Update the plan |
| `customer.subscription.deleted` | Remove access |

## Questions to ask your developer

You don't need to read code to ask these:

1. What happens if our server is down when somebody pays?
2. What happens if Stripe sends the same message twice?
3. How will we know if webhooks stop working?
4. Can you show me a failed event being replayed?

Clear answers to all four mean your payments are in good hands. For more questions like these, see [how to hire a freelance full stack developer](/d/hire-freelance-full-stack-developer).
