For most new web apps, a managed platform such as Vercel, Render, Railway or Netlify is the right starting point: quick to set up, with little to maintain. Move to your own server or a cloud provider such as AWS when costs, compliance or unusual workloads make the managed option a poor fit.

The most important hosting decision isn't which company. It's that the account is in your name.

## The main options

| Option | Examples | You manage | Good for |
| --- | --- | --- | --- |
| Static hosting | Cloudflare Pages, Netlify, GitHub Pages | Almost nothing | Sites with no server-side code |
| Frontend platform | Vercel, Netlify | Very little | Next.js and similar frameworks |
| App platform | Render, Railway, Fly.io | Little | APIs, workers, databases |
| Virtual server (VPS) | DigitalOcean, Hetzner, AWS Lightsail | Updates, security, backups | Predictable workloads on a budget |
| Cloud provider | AWS, Google Cloud, Azure | A lot | Scale, compliance, many services |

Moving from top to bottom gives you more control and lower prices at scale, in exchange for more of your developer's time.

## Static sites need almost nothing

If your pages don't change per visitor, they can be served as plain files from a global network. This website works that way: each page is built into HTML when published. It's fast, cheap and has very little to attack or maintain.

## Frontend platforms

Vercel is made by the team behind Next.js, and deploying a Next.js app there takes minutes. Every change gets its own preview link, which is useful for [reviewing work](/d/how-to-report-a-bug-to-your-developer). Its Pro plan is [$20 a month per developer seat](https://vercel.com/pricing), plus usage. Its free Hobby plan is meant for personal, non-commercial projects, so a business site should be on a paid plan.

Check how usage is billed. Bandwidth, function time and image optimisation can grow with traffic.

## App platforms

Background workers, queues, scheduled jobs and long-running tasks don't fit well on frontend platforms. In [ClipFlow](https://github.com/VedantBhawsar/clipflow), my publishing tool for YouTube creators, the web app and the video processing worker are separate pieces for exactly this reason. App platforms such as Render and Railway run both, plus managed databases, without you maintaining servers.

## Your own server

A virtual server is often the cheapest option for steady traffic, and gives full control. In exchange, someone has to:

- Apply security updates
- Configure the firewall, HTTPS and the web server
- Set up and test backups
- Monitor disk, memory and uptime
- Fix it at 2 a.m. when it falls over

Docker makes this more repeatable, but it doesn't remove the work. Include it in your [maintenance plan](/d/website-maintenance-cost).

## The big cloud providers

AWS, Google Cloud and Azure can do almost anything, including meeting strict compliance and data residency rules. They also have the most complex billing. Use them when you need a specific service, such as S3 storage, which many apps use even when hosted elsewhere.

Set billing alerts on day one. Surprise cloud bills usually come from something left running.

## How to choose

1. **Static site?** Static hosting.
2. **Next.js app, small team?** Vercel or similar.
3. **API with background jobs?** An app platform.
4. **Steady traffic, tight budget, developer happy to maintain servers?** A VPS.
5. **Compliance, data residency or very large scale?** A cloud provider.

If your customers' personal data must stay in a particular country, choose a provider and region that support that. Check your contracts and the [DPDP Act checklist](/d/dpdp-act-website-checklist).

## Rules that apply everywhere

- **Your account, your card.** Invite the developer. Don't use theirs. The [handover checklist](/d/website-handover-checklist) explains why.
- **Backups you've restored.** Not just backups that exist.
- **Billing alerts.**
- **Uptime monitoring** that emails someone who'll act on it.
- **Preview or staging environment** for testing changes before they go live.

## Questions to ask your developer

- Why this host for our app specifically?
- What will it cost at today's traffic, and at ten times that?
- What would make us move, and how hard would it be?
- Who gets alerted when it goes down?

For Next.js specifically, see the hosting question in [hiring a freelance Next.js developer](/d/hire-freelance-nextjs-developer).
