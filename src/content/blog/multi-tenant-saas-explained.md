A multi-tenant SaaS app serves many customer organisations from one system, with each organisation's data kept separate. Almost every B2B SaaS works this way. The decision that matters early is how that separation is enforced, because it's expensive to change later and a mistake means one customer seeing another's data.

## What "tenant" means

A tenant is one customer organisation: a company, a clinic, a school. It has its own users, settings and data. Multi-tenancy means they all share the same application and infrastructure instead of each getting their own copy.

In [HookScope](https://github.com/VedantBhawsar/HookScope), my open-source webhook tool, each team creates projects and endpoints, and every webhook, alert and replay belongs to one of those. Every query has to stay inside the right boundary.

## Three ways to separate data

| Approach | How it works | Good for |
| --- | --- | --- |
| Shared tables | Every row has a tenant ID, and every query filters by it | Most new SaaS products |
| Schema per tenant | Each tenant gets its own set of tables in one database | Moderate numbers of larger customers |
| Database per tenant | Each tenant gets its own database | Few, large customers with strict requirements |

**Shared tables** are the cheapest to run and the easiest to change. The risk is a single forgotten filter exposing data across tenants. **Separate databases** give the strongest isolation and the highest cost, and every schema change has to be applied many times.

For a first version, shared tables with strong safeguards are usually right. You can move a large customer to its own database later if a contract requires it.

## Making shared tables safe

The danger is one query, somewhere, that forgets `WHERE tenant_id = ...`. Defences, from weakest to strongest:

1. **Developer discipline.** Not enough on its own.
2. **A helper that adds the filter automatically,** so normal code can't forget it.
3. **Database-level rules.** PostgreSQL's [row-level security](https://www.postgresql.org/docs/current/ddl-rowsecurity.html) lets the database itself restrict which rows each request can see or change. Even buggy application code can't read another tenant's rows.
4. **Automated tests** that log in as tenant A and try to read tenant B's data.

Ask for at least two of these. Broken access control is the [most serious web app risk](/d/web-app-security-checklist) on OWASP's current list.

## Other decisions to make early

**Can one person belong to several tenants?** An accountant working for three companies, for example. Supporting this later changes login, permissions and the interface.

**Roles inside a tenant.** Owner, admin, member, read-only. Keep the first version to two or three roles.

**Custom domains and branding.** Some customers will want `app.theircompany.com` and their own logo. It's achievable, but plan for it.

**Per-tenant limits.** Plans often limit seats, projects or usage. Those limits connect directly to [subscription billing](/d/saas-subscription-billing-checklist).

**Noisy neighbours.** One tenant running a huge import shouldn't slow everyone else down. Background queues and per-tenant rate limits help.

**Data export and deletion.** Tenants leave. You need to export their data and delete it on request, which privacy laws such as India's [DPDP Act](/d/dpdp-act-website-checklist) increasingly require.

## Questions to ask your developer

- How is tenant data separated, and what stops a query forgetting the filter?
- Is there a test that tries to cross tenants?
- Can a user belong to more than one organisation?
- How would we move one large customer to its own database?
- How do we export or delete one tenant's data?

## Don't over-engineer it

You don't need a database per customer, microservices, or regional data centres for your first ten customers. You need one well-designed database with a tenant ID on every table, safeguards that make leaks hard, and tests that prove it.

Start with the [MVP guide](/d/saas-mvp-freelance-developer), and make tenancy one of the decisions in your [project brief](/d/website-project-brief-template).
