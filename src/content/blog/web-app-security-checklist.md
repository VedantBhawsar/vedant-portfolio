You don't need to be a security expert to keep a web app reasonably safe. You need to make sure a handful of basics are in place, because most real-world breaches of small apps come from those basics being missed, not from clever attacks.

This checklist is for founders and product owners. It's based on the [OWASP Top 10:2025](https://top10.owasp.org/2025/), the industry's standard list of the most serious web application risks, translated into questions you can ask.

## The risks that matter most

| OWASP 2025 risk | In plain English |
| --- | --- |
| Broken access control | One user can see or change another user's data |
| Security misconfiguration | A setting left open, such as a public storage bucket or debug mode |
| Software supply chain failures | A library your app uses is vulnerable or malicious |
| Cryptographic failures | Passwords or sensitive data not properly protected |
| Injection | User input treated as a command by the database or browser |
| Authentication failures | Weak login, or sessions that are easy to steal |

The list also covers insecure design, data integrity failures, poor logging and alerting, and mishandled errors.

Number one is the one to focus on. It's the most common and the easiest to miss in testing, because everything *looks* fine when you're logged in as yourself.

## 1. Every request checks who is asking

Try this yourself. Log in as one test customer, open a record, and copy the address. It might end in `/invoices/1042`. Log in as a different customer and paste it. You should get an error, not the invoice.

The check must happen on the server for every request. Hiding a button isn't security. Ask your developer whether there are automated tests that try to read another user's data.

## 2. Logins are handled by something proven

- Passwords stored with a slow hashing algorithm such as Argon2 or bcrypt, never as plain text
- Limits on repeated login attempts
- Two-factor authentication for admin accounts at least
- Password reset links that expire and work once

Using a well-known authentication library or service is usually safer than writing it from scratch.

## 3. Secrets stay secret

API keys, database passwords and payment secrets should never be in the code repository or in code that reaches the browser. Ask where they're stored and who can see them. Replace any key that has been pasted into chat or email.

## 4. Libraries are kept up to date

Modern apps depend on hundreds of open-source packages. Ask:

- Is there an automatic alert for vulnerable dependencies, such as GitHub's Dependabot?
- How often are updates applied?
- Is the runtime version still supported? For Node.js, see [this guide](/d/hire-freelance-nodejs-developer).

## 5. Input is never trusted

Everything from users, including uploaded files, URL parameters and form fields, is treated as untrusted. In practice that means database queries with parameters instead of glued-together text, file uploads checked for type and size, and output escaped before it's shown on a page. If your app uses AI on uploaded documents, add [prompt injection](/d/ai-chatbot-for-business-documents) to that list.

## 6. Payments and webhooks are verified

Payment confirmations must be verified on the server, never trusted from the browser. The [Stripe](/d/stripe-webhook-integration-checklist) and [Razorpay](/d/razorpay-integration-checklist) checklists show how.

## 7. You'll know when something goes wrong

- Errors are tracked and alert somebody
- Admin actions and logins are logged
- Backups run automatically, and a restore has been tested
- Someone knows what to do if there's a breach. In India, the DPDP Rules set [deadlines for reporting](/d/dpdp-act-website-checklist).

## 8. Settings are locked down before launch

- Debug mode off in production
- HTTPS everywhere
- Storage buckets private unless deliberately public
- Admin pages not reachable by guessing the address
- Default passwords changed

## Questions to ask your developer

1. How do you stop one customer seeing another's data, and how is it tested?
2. Where are our secrets stored?
3. How will we hear about a vulnerable library?
4. What's logged, and who gets alerted?
5. When did we last restore a backup?

Confident, specific answers are a good sign. For a product handling money, health or personal data, also pay for an independent security review before launch.
