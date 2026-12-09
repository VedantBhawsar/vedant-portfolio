Before you pay for a custom online booking system, try a ready-made tool such as Calendly, Cal.com or a booking plugin for your platform. Build your own when your booking rules are unusual: shared resources, multi-step services, packages, or bookings that must flow into your own records.

Here's how to decide, and the parts of a booking system that need the most care.

## Ready-made or custom?

| Your needs | Best option |
| --- | --- |
| One person, one type of appointment | Ready-made scheduling tool |
| Small team, a few services, online payment | Ready-made tool with payments |
| Rooms, equipment or staff shared between services | Custom, or a specialist industry tool |
| Packages, memberships or course credits | Custom, or a specialist tool |
| Bookings must create records in your own system | Custom, or a tool with a good API |
| Clinic with patient records and care plans | Specialist software or custom |

Many industries have specialist tools, for salons, clinics, fitness studios and tutors. Check them before commissioning a build. They've already solved problems you haven't thought of yet.

## Parts that need the most care

**Double bookings.** Two people clicking the same 11:00 slot at the same moment. The database itself must refuse the second booking, using a constraint or a lock. A check in the code is not enough, for the same reason a duplicate check fails for [webhooks](/d/stripe-webhook-integration-checklist).

**Holding a slot during payment.** If customers pay online, hold the slot for a few minutes while they pay, then release it if they don't. Otherwise someone else books it, or it stays blocked forever.

**Time zones.** Store every booking in one standard time, and show it in each person's local time. This matters as soon as you have online sessions or customers who travel.

**Availability rules.** Working hours, breaks, holidays, buffer time between appointments, minimum notice and how far ahead people can book. Write them down before development starts. They're usually more complicated than they first seem.

**Cancellations and changes.** Who can cancel, until when, and what happens to the payment. A self-service reschedule link saves a lot of phone calls.

## Reminders cut no-shows

Send a confirmation straight away and a reminder the day before, with an easy way to cancel. Email works. SMS and WhatsApp are read more. See the [WhatsApp integration guide](/d/whatsapp-business-api-integration) for how template messages work.

Add a calendar invitation file to the confirmation so the booking appears in the customer's own calendar.

## Payments and deposits

Options, from simplest to most involved:

1. Pay at the appointment
2. Deposit when booking, the rest later
3. Full payment when booking
4. Packages or memberships that use credits

Each step adds refund and cancellation rules. For Indian payments, the [Razorpay checklist](/d/razorpay-integration-checklist) covers the integration.

## The admin side

Staff need to see the day's bookings, add bookings taken by phone, block time off, and see who has paid. This side is often under-specified and ends up being where most of the time goes.

On [Dorayme](https://dorayme.in/), a healthcare platform I worked on, the doctor portal mattered as much as anything patients saw: patient management, care plans, notes and progress tracking. In healthcare, privacy rules also apply. See the [DPDP Act checklist](/d/dpdp-act-website-checklist).

## Sync with calendars

Staff often want bookings in Google Calendar or Outlook, and busy times from those calendars to block slots. Two-way sync is useful and adds work, because both sides can change. One-way, from your system to their calendar, is simpler and often enough.

## A sensible first version

- One location, your existing services, your current working hours
- Online booking with a confirmation and a reminder
- A simple admin list with manual bookings
- Payment or deposit only if no-shows are already costing you money

Add packages, staff rotas and calendar sync once the basics are in use. The [spreadsheet to web app guide](/d/spreadsheet-to-web-app) uses the same "one painful job first" approach.

## Questions to ask your developer

- What stops two people booking the same slot?
- What happens to a slot while someone is paying?
- How are time zones handled?
- Can staff add bookings taken by phone?
- What does a customer do to reschedule?

Write your availability rules into a [project brief](/d/website-project-brief-template) before you ask for quotes. Clear rules lead to estimates you can compare.
