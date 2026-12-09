Build a web app, possibly installable as a progressive web app (PWA), when your users mainly need forms, dashboards, content and notifications. Build a native or cross-platform mobile app when you need heavy use of the phone's hardware, app store discovery, or the smoothest possible experience for daily use.

Many products should start on the web and add a mobile app once people are using it.

## Quick comparison

| | Web app / PWA | Native or cross-platform app |
| --- | --- | --- |
| Works on | Any device with a browser | iOS and Android, through app stores |
| Install | Optional, from the browser | From the App Store or Play Store |
| Updates | Instant, for everyone | Store review, users update |
| Push notifications | Yes, including iPhone from iOS 16.4 when added to the Home Screen | Yes |
| Camera, GPS, files | Mostly yes | Yes |
| Bluetooth, background tasks, widgets | Limited, especially on iPhone | Yes |
| Store fees on digital sales | None | Platform rules apply |
| Cost to build | One codebase | One or two more codebases |

## What a PWA is

A progressive web app is a website that can be installed on a phone's home screen, opens in its own window, works partly offline and can send notifications. To the user, it looks much like an app.

On iPhone, the catch is that web push notifications only work once the person has [added the app to their Home Screen](https://webkit.org/blog/13878/web-push-for-web-apps-on-ios-and-ipados/), supported since iOS 16.4. Many people don't know how to do that, so you'll need to show them.

## When web is enough

- Customers use it occasionally: booking, ordering, checking status
- Staff use it at work, on laptops and phones
- Most traffic comes from Google or links, not app store searches
- You need to change it often
- The budget can only cover one platform

Business tools, booking systems, client portals and most B2B SaaS sit happily here.

## When you need a mobile app

- **Daily use** where smoothness matters: messaging, fitness, habit apps
- **Hardware:** Bluetooth devices, background location, health data
- **Offline first:** field staff in places with no signal
- **App store presence** is how your customers expect to find you
- **Home screen widgets, watch apps** or deep phone integration

## Native or cross-platform?

**Native** means separate apps in Swift for iOS and Kotlin for Android. Best performance and access, highest cost.

**Cross-platform** means one codebase for both, using React Native or Flutter. Much cheaper, and good enough for most business apps.

If your web app is built in React, React Native lets you share knowledge and some code. That's one reason to choose React for the web version. See [hiring a freelance React developer](/d/hire-freelance-react-developer).

## The common path

1. **Build a responsive web app** that works well on phones.
2. **Make it installable** as a PWA, with notifications where they help.
3. **Watch how people use it.** Which features, which devices, how often.
4. **Build a mobile app** for the part people use every day, if the data supports it.

The backend, database and logic you built for the web serve the mobile app too, so step 4 costs less than starting with it.

## Things people forget about app stores

- Apple and Google review every update, which can take time
- You need developer accounts, privacy labels and screenshots
- Rules on in-app payments for digital goods differ by platform and country, so check them before you plan pricing
- Users don't all update, so old versions stay in use

## Questions to ask your developer

- What does a mobile app give us that a good web app can't?
- Which features need the phone's hardware?
- Can the same backend serve both?
- What does it cost to keep both up to date?

Plan the timeline with [how long it takes to build a web app](/d/how-long-does-it-take-to-build-a-web-app), and start with the smallest useful version from the [MVP guide](/d/saas-mvp-freelance-developer).
