## The problem

When a customer pays, Stripe tells your server with a webhook. When someone pushes code, GitHub does the same. If that message is lost, rejected or processed twice, you get a customer who paid but has no access, or an order that ships twice. And usually nobody can say what happened, because the message is gone.

HookScope sits between the provider and your app. Every webhook is verified, saved, forwarded to your server with retries, and shown on a live dashboard. When something fails, you can see exactly which attempt failed and why, then replay it.

## What I built

- **Projects and endpoints:** each customer creates projects, and each project gets its own webhook addresses with their own signing secrets and custom headers.
- **Signature checks:** every incoming webhook is checked against the endpoint's secret, with a choice of off, optional or strict.
- **Archive and audit trail:** the full message is stored in S3, and every delivery attempt is logged with its result.
- **Forwarding with retries:** messages are sent on to the customer's own server, with five retries spaced further apart each time.
- **Dashboard and alerts:** events, deliveries and failures in one place, with alert rules that show up instantly as notifications.
- **Accounts and billing:** sign-in with email, Google or GitHub, onboarding, and Stripe subscriptions with usage limits.

## How it works

HookScope is three separate apps that share one database:

1. **Intake.** A small, fast Fastify service does only one thing: accept the webhook, check its signature, and put it in a queue. It replies to Stripe straight away, which matters because Stripe [retries messages that are slow to answer](/d/stripe-webhook-integration-checklist).
2. **Worker.** A background worker takes each message from the queue, saves it to S3, records it in PostgreSQL, forwards it, and logs the result.
3. **Dashboard and API.** An Express API and a Next.js dashboard handle logins, settings and alerts.

Keeping intake separate means a busy dashboard, or a slow login, can never make a webhook time out.

## Decisions and trade-offs

**Keeping the raw message.** Signature checks only work on the exact bytes the provider sent. Most frameworks parse the JSON first, which changes those bytes and breaks every check. The intake service keeps a copy of the original before anything else touches it.

**A secret per endpoint.** A single shared secret in a settings file would mean one leak exposes every customer. Each endpoint has its own secret, and the address itself contains a token that's stored only as a hash. This is the core of making a product [safe for many customers at once](/d/multi-tenant-saas-explained).

**Large messages go to storage, not the database.** Webhook bodies can be big, and most are never read again. The full body goes to S3, and the database keeps a link plus the fields the dashboard needs. The database also refuses to save the same event twice for the same endpoint, so a provider sending a message again doesn't create a duplicate.

**Writing the log before retrying.** If a delivery fails, the failure is recorded before the job is put back in the queue. That way a crash between attempts can never erase the evidence of what went wrong.

**Sign-in that notices stolen tokens.** Login tokens are refreshed regularly, and each refresh token can be used only once. If an old one is used again, HookScope assumes it was stolen and signs out that whole session.

## Built with

Fastify, Express and Next.js on Bun, BullMQ on Redis, PostgreSQL through Prisma, and S3, with LocalStack for local development. It's a Turborepo monorepo, and the [source is on GitHub](https://github.com/VedantBhawsar/HookScope).

## What this means for your project

If your business runs on payments, orders or bookings, webhooks are where money quietly goes missing. HookScope is the long version of what I check in every integration I build: verify the message, save it first, answer quickly, process it in the background, and ignore duplicates. My [Stripe webhook checklist](/d/stripe-webhook-integration-checklist) and [Razorpay checklist](/d/razorpay-integration-checklist) are the short version.
