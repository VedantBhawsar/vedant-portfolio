## The problem

A link shortener looks simple: take a long address, give back a short one. The hard part is that every click has to redirect instantly, while also recording where the click came from, on what device, and whether the customer's plan still allows it.

Sniplink is a complete link shortener product: short links with expiry dates, click analytics by country and device, plans with limits, and Stripe subscriptions.

## What I built

- **Short links:** eight-character codes, with optional expiry dates and a countdown on the dashboard.
- **Analytics:** clicks by country, browser and device.
- **Plans and billing:** Stripe Checkout and subscriptions, with each plan's limits enforced by the API.
- **Accounts:** sign-up and login, with tokens kept in secure cookies.
- **Developer extras:** API documentation, a health check page, rate limits, and automatic checks on every code push.

## How a click works

1. Someone opens a short link.
2. The server looks the code up in Redis, an in-memory store. A hit takes about 0.2 ms, compared with 5 to 20 ms to ask the database.
3. If Redis is unavailable, a small cache inside the server answers instead, then the database. Redirects keep working either way.
4. The visitor is redirected straight away.
5. The click is added to a queue in about 0.3 ms. A background worker picks up clicks 50 at a time, works out the country and device, and saves them in one batch.

The visitor never waits for the analytics. That's the main idea of the whole product.

## Decisions and trade-offs

**Recording clicks after the redirect, not before.** Looking up a country, reading the browser details and writing to the database would add 10 to 30 ms to every click, and the database would slow down under heavy traffic. Putting clicks in a queue and saving them in batches keeps redirects fast, no matter how busy the analytics side gets.

**A Redis list instead of a full message broker.** Kafka or RabbitMQ would be more infrastructure to run and pay for, with no real benefit at this size. A Redis list keeps clicks in order and survives a server restart, and Redis was already needed for caching.

**No edge redirects.** Serving redirects from a CDN would be faster still, but it would remove the server from the path, and with it the analytics. For a product whose value is the analytics, that's the wrong trade.

**Secure cookies instead of browser storage.** Login tokens are kept in cookies that page scripts can't read, so a malicious script can't steal them. The usual risk with cookies, requests from other sites, is blocked by marking them same-site only.

**Rate limits shared across servers.** Limits like "five login attempts per 15 minutes" are stored in Redis, not in each server's memory. Otherwise, running two servers would quietly double every limit.

## Built with

React 19 with Vite, an Express 5 API on Bun, PostgreSQL through Prisma, Redis, and Stripe. It's a Turborepo monorepo with automated checks on GitHub Actions, and the [source is on GitHub](https://github.com/VedantBhawsar/Sniplink).

## What this means for your project

Most SaaS products have a hot path: the one action users repeat constantly, which has to stay fast as everything around it grows. Sniplink is a small product built entirely around protecting one. It also has the parts every paid product needs: accounts, plans, limits and [subscription billing](/d/saas-subscription-billing-checklist). If you're planning a [SaaS MVP](/d/saas-mvp-freelance-developer), that's the base I'd start from.
