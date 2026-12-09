## The problem

Integrative care, such as meditation, sound healing and yoga, works best as a plan a patient follows week by week, with a doctor watching their progress. In practice, that plan usually lives in messages, PDFs and memory. The doctor can't easily see whether a patient is keeping up, and the patient has no single place to find what they were asked to do.

Dorayme brings all three sides into one platform: a portal for doctors, an app for patients, and a console for the team that runs it.

## What I built

Dorayme is three apps, one for each kind of user.

**The admin console**, for the team that runs the platform:

- Create doctor accounts and approve doctors before they can work with patients.
- Manage the shared library of therapy content and resources that doctors draw on.

**The doctor portal**, where the care happens:

- Add patients and manage them from one place.
- Create care plans, a course of therapy for each patient, made up of assigned meditation, sound healing and yoga sessions.
- Write clinical notes and track each patient's progress through their plan.

**The patient app**, for the people following a plan:

- Onboarding that sets up their account and profile.
- Subscription checkout through Stripe.
- A guided audio and video library, with the sessions their doctor assigned.

## How the three sides fit together

The work flows in one direction:

1. **The admin creates and approves a doctor.** Nobody can treat patients on the platform until the team has checked them.
2. **The doctor adds a patient and builds their course.** They choose sessions from the library and assign them as a care plan.
3. **The patient subscribes and follows the plan.** Their app shows what to do next, with the audio and video sessions ready to play.
4. **The doctor watches progress.** They see how the patient is getting on, write notes, and adjust the plan.

Each app shows only what that person needs. A patient never sees the doctor's notes or admin tools, and a doctor works only with their own patients.

## Decisions and trade-offs

**Three apps instead of one app with many settings.** Doctors, patients and admins do very different jobs. One app with menus hidden by role gets confusing and is easy to get wrong, since one missed check can show a patient something meant for a doctor. Separate apps give each user a focused set of screens.

**Approval before access.** In healthcare, who is allowed to treat patients matters more than a quick sign-up. Doctors are created or approved by the admin team rather than signing themselves up, which is a small amount of friction for a large amount of trust.

**A shared library, assigned per patient.** Doctors don't upload a new video for every patient. They pick from a managed library and assign it, which keeps the content consistent and lets the admin team update a session once for everyone.

**Subscriptions through Stripe.** Patients pay a recurring subscription, so the platform has to handle renewals and failed payments, not just one checkout. Stripe handles the payment details, so card data never touches Dorayme's own servers. My [subscription billing checklist](/d/saas-subscription-billing-checklist) covers what that involves.

**Server state handled in one place.** All three apps are built with Next.js and React, using TanStack Query for loading and caching data. Loading, caching and refreshing work the same way on every screen, instead of each one handling it differently.

## Built with

Next.js 15 and React 19 across all three apps, TanStack Query for data loading and caching, shadcn/ui for the interface, and Stripe for subscriptions. It's live at [dorayme.in](https://dorayme.in/).

## What this means for your project

Many products have more than one kind of user: a clinic and its patients, a school and its students, a marketplace and its sellers. The hard part isn't any single screen. It's deciding who can see and change what, and making the hand-offs between them simple. Dorayme is that problem in a field where getting it wrong matters. If your product has several user types, read [multi-tenant SaaS explained](/d/multi-tenant-saas-explained) and the [SaaS MVP guide](/d/saas-mvp-freelance-developer), then let's talk about how the roles should work.
