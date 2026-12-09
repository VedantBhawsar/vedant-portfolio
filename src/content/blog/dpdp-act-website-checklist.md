If your website or app collects personal data from people in India, the Digital Personal Data Protection Act, 2023 and the DPDP Rules, 2025 apply to you. The Rules were notified in November 2025, with most obligations taking effect after an 18-month transition. That gives businesses until around May 2027 to get ready, and building it into a new product now is much cheaper than retrofitting it then.

*This is general information from a developer, not legal advice. For anything sensitive, such as health, children's or financial data, speak to a lawyer.*

## The timeline

According to the [government's backgrounder](https://pib.gov.in/PressReleasePage.aspx?PRID=2190655), the rules are being phased in over 18 months:

| When | What applies |
| --- | --- |
| November 2025 | The Data Protection Board is set up |
| About 12 months later | Registration of consent managers |
| About 18 months later | Most obligations on businesses: notice, consent, security, breach reporting, rights |

Check the official text for exact dates, as they're counted from notification.

## Who it applies to

Any business that decides why and how personal data is processed. The Act calls this a "data fiduciary". If your site has a contact form, accounts, newsletter, bookings or payments, you're almost certainly one.

The developer or hosting company that handles data for you is a "data processor". You remain responsible for what they do, so your contracts with them matter.

## What your website needs

**1. A clear notice.** Before or when you collect data, tell people what you collect, why, and how they can withdraw consent or complain. Plain language, not a 20-page policy only lawyers read.

**2. Real consent, where consent is the basis.** A clear action, not a pre-ticked box. Separate choices for separate purposes, such as "send me marketing emails". Withdrawing should be as easy as giving it.

**3. Collect only what you need.** Every field in a form should have a reason. If you don't need a date of birth, don't ask for it.

**4. Reasonable security safeguards.** Encryption, access controls, logging and backups. Failing to take reasonable safeguards carries the Act's largest penalty, up to ₹250 crore. The [web app security checklist](/d/web-app-security-checklist) covers the practical basics.

**5. Breach reporting.** If personal data is breached, the Rules require you to inform the Data Protection Board and the people affected without delay, with a detailed report to the Board within 72 hours. Plan who does what before it happens.

**6. Delete data you no longer need.** When the purpose is finished, the data should go. Your system needs a way to do that, not just a policy that says so.

**7. Respond to rights requests.** People can ask to see, correct or erase their data, and complain. You need a contact point and a process, with someone responsible for answering.

**8. Extra care for children's data.** Processing data about children, meaning under 18 in the Act, generally requires verifiable parental consent, and tracking or targeted advertising directed at children is restricted.

## What to build into the product

| Feature | Why |
| --- | --- |
| Consent records: who, what, when, which version of the notice | Proof if challenged |
| Separate opt-ins for marketing | Consent per purpose |
| Account deletion and data export | Rights requests |
| Retention rules, with automatic clean-up | Deleting data no longer needed |
| Access logs for admin actions | Security and investigation |
| A list of every service that receives personal data | Processor contracts and breach response |

That last one is easy to forget: analytics, email services, payment gateways, chat widgets, AI APIs. Each one receives personal data, and each needs to be on your list. For [multi-tenant SaaS](/d/multi-tenant-saas-explained), you'll also need to export or delete one customer's data on request.

## Cookies and tracking

The Act doesn't use the word "cookie", but tracking that processes personal data still needs a lawful basis. Remove trackers nobody uses. It improves privacy and [speed](/d/why-is-my-website-slow) at the same time.

## Questions to ask your developer

- Where is personal data stored, and who can access it?
- How do we delete one person's data everywhere, including backups and third-party services?
- How do we record consent?
- Which outside services receive our users' data?
- Who would we call first if there were a breach?

Put the answers in your [contract](/d/freelance-web-development-contract) and your [handover documents](/d/website-handover-checklist), so the knowledge stays with your business.
