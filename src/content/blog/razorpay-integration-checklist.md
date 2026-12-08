A safe Razorpay integration creates the order on your server, verifies the payment signature, captures the payment, and listens for webhooks in case the customer closes the tab. Most "money was deducted but my order isn't showing" complaints start with one of those being skipped.

This checklist is based on Razorpay's documentation as of December 2026. If you don't write code, read the next two sections and the last one.

## Razorpay or Stripe in India?

For a new Indian business selling in India, Stripe usually isn't an option. It's [invite-only in India](https://support.stripe.com/questions/stripe-accounts-are-invite-only-in-india), and its focus is on businesses expanding internationally. If you already have an Indian Stripe account, it continues to work.

Razorpay isn't the only choice. Cashfree, PayU and others work in a similar way, so most of this checklist applies to them too, though the details differ.

## What it costs

[Razorpay's published pricing](https://razorpay.com/pricing/) lists:

| Item | Published fee |
| --- | --- |
| Setup and yearly maintenance | ₹0 |
| Domestic payments, including UPI | 2% |
| Corporate credit cards | 2.15% |
| International cards | Up to 3% |
| GST | 18% of the fee |

On a ₹1,000 domestic order, the fee is ₹20 and the GST on it is ₹3.60. You receive ₹976.40. Check the current page before you set prices, because fees change.

## 1. Create the order on the server

The browser should send *what* the customer is buying, never *how much* it costs. Anyone can edit a price in their browser.

Your server looks up the price, creates a Razorpay order and passes the order ID to the checkout. Amounts are in paise, so ₹500 is `50000`. Getting this wrong means charging 1% of the price, or 100 times too much.

Don't skip the order. Razorpay says payments made without an order ID [can't be captured and are refunded automatically](https://razorpay.com/docs/payments/payment-gateway/web-integration/standard/integration-steps/).

## 2. Verify the signature

After payment, the checkout returns a payment ID and a signature. Check them on the server before you confirm anything:

```js
import { createHmac, timingSafeEqual } from 'node:crypto'

// orderId comes from your own database, not from the browser
function isValidPayment(orderId, paymentId, signature) {
  const expected = createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
    .update(`${orderId}|${paymentId}`)
    .digest('hex')
  const a = Buffer.from(expected)
  const b = Buffer.from(String(signature))
  return a.length === b.length && timingSafeEqual(a, b)
}
```

The key secret must stay on the server. If it has ever been in browser code or a public repository, replace it.

## 3. Make sure payments are captured

An authorised payment isn't yours yet. It has to be captured, and if that doesn't happen within three days, Razorpay refunds the customer.

Automatic capture is the default. Confirm the setting in your dashboard, then make one small live payment and check that its status says "captured".

## 4. Add webhooks

A customer can pay by UPI, switch apps and never return to your site. A webhook tells your server about the payment anyway.

[Razorpay's webhook guidance](https://razorpay.com/docs/webhooks/best-practices/) has four points to design for:

- **Reply within five seconds.** Save the event, reply, and do the slow work afterwards.
- **Expect duplicates.** Store the `x-razorpay-event-id` header and ignore an ID you have already handled.
- **Don't rely on the order.** "Captured" can arrive before "authorized".
- **Watch for failures.** After 24 hours of failed deliveries, Razorpay disables the webhook, and you have to switch it on again yourself.

Set the alert email to an inbox somebody reads. Webhooks have their own signature and their own secret, checked against the raw request body. The [Stripe webhook checklist](/d/stripe-webhook-integration-checklist) shows the same pattern with code.

## 5. Test the unhappy paths

1. Close the tab straight after paying. Does the order still appear?
2. Let a payment fail, then try again. Is there one order or two?
3. Refund part of an order. Does your admin screen show it?
4. Turn the server off, pay in test mode, and turn it back on. Does the order catch up?

## Before you go live

Start the account verification early, because approval can take longer than the code. Have your contact, refund, privacy and terms pages ready. Open the account in your business's name, with your bank details, and invite the developer as a user.

## Questions to ask your developer

- Where is the price decided, the browser or the server?
- What happens if the customer pays and closes the tab?
- How will we find out if webhooks stop?
- Who can issue refunds?

You want "the server", "the webhook handles it", "an alert", and a short list of names. For the rest of your project, see [how to hire a freelance full stack developer](/d/hire-freelance-full-stack-developer).
