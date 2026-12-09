The WhatsApp Business API, now called the WhatsApp Business Platform, lets your website or app send messages automatically: order confirmations, appointment reminders, login codes and replies to customer questions. It's different from the free WhatsApp Business app on your phone, and it has rules that shape what you can build.

Here's how it works, what it costs, and what to decide before a developer starts.

## App or Platform?

| | WhatsApp Business app | WhatsApp Business Platform |
| --- | --- | --- |
| Used from | A phone | Your software, through an API |
| Automation | Quick replies, away messages | Anything your system triggers |
| Several staff on one number | Limited | Yes, through an inbox tool |
| Cost | Free | Per message, plus any provider fees |
| Good for | Small shops chatting by hand | Notifications and support at volume |

If you send a handful of messages a day by hand, the app is enough. If messages should go out because something happened in your system, you need the Platform.

## The two rules that shape everything

**1. Outside a conversation, you can only send approved templates.** A template is a pre-written message with blanks, such as "Hi {{1}}, your order {{2}} has shipped." Templates are submitted to Meta for review and sorted into categories: marketing, utility and authentication.

**2. Inside the customer service window, you can reply freely.** When a customer messages you, a 24-hour window opens, and it resets each time they message again. Inside it, you can send normal replies, not just templates.

So "send customers a WhatsApp whenever we like, about anything" isn't how it works. Plan your messages around these two rules.

## What it costs

Meta has [charged per message since July 2025](https://developers.facebook.com/docs/whatsapp/pricing), with prices depending on the template category and the recipient's country. Marketing messages cost the most and authentication messages the least.

Some messages are free or cheaper, for example replies inside a window opened by a click-to-WhatsApp ad. The rules change from time to time, so check Meta's pricing page for your country before you budget.

If you use a business solution provider rather than connecting directly to Meta, expect their own monthly or per-message fee on top.

## Direct or through a provider?

**Direct, with Meta's Cloud API.** Lowest running cost. Your developer builds the sending, receiving and inbox features you need.

**Through a provider.** Companies such as Gupshup, Interakt, WATI and Twilio add a ready-made shared inbox, templates editor and broadcast tools. Faster to start, more expensive per month.

A common pattern is a provider for the team inbox and marketing, with your own system sending transactional templates through the API.

## What a developer builds

1. **Sending templates** when events happen: order paid, appointment tomorrow, password reset.
2. **Receiving messages** through a webhook, and storing them against the right customer.
3. **Delivery status:** sent, delivered, read, failed. Store these, because failed messages need a fallback such as SMS or email.
4. **Opt-in and opt-out.** Record when and how each customer agreed to WhatsApp messages, and stop when they ask.
5. **A handover to a human** when an automated reply can't help.

Webhooks here need the same care as payments: verify they really came from Meta, expect duplicates, and reply quickly. The [Stripe webhook checklist](/d/stripe-webhook-integration-checklist) explains the pattern.

## Before you start

- **Use a number you can dedicate.** A number registered on the Platform generally can't be used in the normal WhatsApp app at the same time.
- **Verify your business with Meta** early. It can take longer than the development.
- **Write your templates first,** and submit them before the code is finished.
- **Keep marketing modest.** Customers who block or report you damage your number's quality rating, which can limit how much you can send.

## Good first uses

| Use | Category |
| --- | --- |
| Order or booking confirmation | Utility |
| Appointment reminder the day before | Utility |
| Login or verification code | Authentication |
| Payment failed, update your card | Utility |
| Answering a customer's question | Service, inside the window |

Booking reminders alone often cut no-shows noticeably. See [building an online booking system](/d/online-booking-system-development) for how they fit together.

## Questions to ask your developer

- Direct Cloud API or a provider, and why?
- What happens when a message fails?
- Where are opt-ins recorded?
- How will staff see and reply to messages?

For the overall project, start with a [brief](/d/website-project-brief-template) that lists each message you want to send and what triggers it.
