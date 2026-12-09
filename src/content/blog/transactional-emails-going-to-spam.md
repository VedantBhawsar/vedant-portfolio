If your website's emails go to spam, the cause is usually one of three things: your domain isn't set up to prove the emails are really from you, you're sending from a shared or ordinary mail server, or marketing and transactional emails are mixed together. All three can be fixed, usually in a day.

Transactional emails are the ones your system sends automatically: password resets, receipts, booking confirmations, login codes. When they land in spam, customers can't log in or think their payment failed.

## Check the basics first

Send a test email to a Gmail address, open it, and choose "Show original". Look for three lines:

- **SPF:** PASS
- **DKIM:** PASS
- **DMARC:** PASS

If any of these is missing or fails, start there. They're DNS records that prove your domain authorised the email.

## What Gmail requires

Google publishes [rules for anyone sending to Gmail](https://support.google.com/a/answer/81126). For all senders, they include:

- SPF or DKIM set up for your domain
- Valid DNS records for the sending server
- A secure (TLS) connection
- A low spam complaint rate. Google asks senders to stay below 0.10%, and never reach 0.30%.

Senders of more than 5,000 messages a day to Gmail also need SPF *and* DKIM, a DMARC record, the "From" domain aligned with SPF or DKIM, and one-click unsubscribe for marketing email.

A small business won't hit 5,000 a day, but meeting the bulk rules anyway is good practice and costs nothing.

## The usual causes

**1. Sending through the web server.** Many sites send email straight from their hosting server, using an address on your domain the server isn't authorised for. Fix: use a dedicated email sending service.

**2. Missing or wrong DNS records.** SPF, DKIM or DMARC absent, or set up for your office email but not for the sending service. Fix: add the records the sending service gives you.

**3. Sending from a free address.** A Gmail or Yahoo address in the "From" line of automated email. Fix: use your own domain.

**4. Marketing and receipts from the same place.** When newsletters get spam complaints, password resets from the same domain suffer too. Fix: send them from different services or subdomains, such as `mail.yourdomain.com` for marketing.

**5. Content that looks like spam.** Shortened links, a single large image, misleading subject lines, or a "From" name that doesn't match your business.

## Use a sending service

Services such as Amazon SES, Postmark, Resend, Brevo and SendGrid are built for transactional email. They handle the sending servers and reputation, and give you:

- The DNS records to add
- Delivery logs: sent, delivered, bounced, complained
- Webhooks when an email bounces, so your system can stop sending to dead addresses

Your developer connects your app to one of these. It's usually a small job.

## Set up DMARC gradually

DMARC tells receiving servers what to do with emails that fail the checks. Start with a policy of `p=none` and reports switched on, so you can see every service sending as your domain. Once everything legitimate passes, move to `quarantine`, then `reject`. This also makes it harder for scammers to send email pretending to be you.

## Write emails that look legitimate

- A clear "From" name: "Acme Bookings", not "noreply"
- A subject line that says what it is: "Your booking for Saturday 14 December"
- Plain text alongside any HTML version
- Links to your own domain
- Your business name and address in the footer

## Checklist for your developer

1. Which service sends our emails?
2. Do SPF, DKIM and DMARC pass?
3. Are marketing and transactional emails separated?
4. What happens when an email bounces?
5. Where can I see whether a specific customer's email was delivered?

The last one matters most for support. When a customer says "I never got the email", you should be able to check in a minute.

Add email to your [launch and handover checks](/d/website-handover-checklist). If your messages need to reach people faster than email, consider [WhatsApp notifications](/d/whatsapp-business-api-integration).
