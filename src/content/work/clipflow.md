## The problem

Publishing one YouTube video is five separate jobs: upload the file, write the description, add chapter timestamps, make a thumbnail, and pick a time to go live. Creators do all five by hand for every video, and the chapters and thumbnail are the parts most often skipped.

ClipFlow turns that into one step. The creator uploads a finished video once. ClipFlow transcribes it, suggests chapters and thumbnails, waits for the creator to approve them, and publishes to YouTube at the scheduled time.

## What I built

- **Accounts and onboarding:** email, password and Google sign-in, then a four-step profile (niche, posting frequency, goal) that recommends a plan.
- **YouTube connection:** the creator connects their channel through Google. The refresh token is stored encrypted, and if Google revokes it, the dashboard shows a reconnect banner instead of failing quietly.
- **Uploads:** large video files go straight from the browser to storage, with a progress bar.
- **The background pipeline:** audio and frame extraction, transcription, AI chapters and summary, AI thumbnails matched to the channel's existing style, and publishing.
- **Live progress:** each step pushes an update to the dashboard as it happens, so the creator sees "Transcribing" turn into "Ready for review" without refreshing.

## How a video moves through it

Each video has a status, and only one part of the system is allowed to move it forward:

1. **Uploaded.** The API creates the record and hands the browser a signed upload link. The video goes directly to storage, so gigabytes of video never pass through the API server.
2. **Extracting.** The API checks the file's real size and type, then queues a job. A worker runs FFmpeg once to pull out the audio and a set of candidate frames.
3. **Transcribing.** The audio goes to AssemblyAI, and the transcript is saved with word-level timings.
4. **Generating.** A language model reads the transcript and writes a summary and chapters. Thumbnails are generated for each chapter from the closest frame, in the style the creator already uses on their channel.
5. **Ready for review.** The creator edits the chapters, picks a thumbnail and schedules it.
6. **Published.** A worker streams the file from storage into YouTube's resumable upload and records the YouTube video ID.

Every step runs as a [background job](/d/hire-freelance-nodejs-developer) in BullMQ, on Redis, so a slow transcription never holds up a web request.

## Decisions and trade-offs

**Uploading straight to storage.** Sending video through the API would tie up the server for minutes per upload and limit how many people can upload at once. A signed upload link, locked to one file name and a maximum size, lets the browser send it directly. The API only checks the result afterwards and deletes anything oversized.

**Splitting errors into "retry" and "stop".** A YouTube timeout is worth retrying. A revoked channel or a rejected API key is not, and retrying it five times only delays the message the creator needs. Each job sorts its errors into those two groups. Temporary ones go back on the queue with a growing delay. Permanent ones mark the video as failed with a readable reason.

**Checking the AI's answer before saving it.** Language models sometimes return chapters in the wrong format or with timestamps out of order. The chapter job validates the answer and, if it's wrong, asks again with the specific problem spelled out, up to three times, before giving up.

**Recovering after a crash.** If the worker restarts halfway through publishing, the video is left in limbo. On every start, the worker looks for these videos. If YouTube already gave back an ID, it finishes the record. If not, it puts the video back in the queue. Each job is safe to run twice, so a retry can't publish a video twice.

## Built with

Next.js and React for the dashboard, an Express API, BullMQ workers on Redis, PostgreSQL through Prisma, FFmpeg, S3-compatible storage, AssemblyAI for transcription, the YouTube Data API, and Gemini for thumbnails. It's a Turborepo monorepo, and the [source is on GitHub](https://github.com/VedantBhawsar/clipflow).

## What this means for your project

Most products have one slow, fragile step: a video to process, a large import, a report to generate, or a third-party API that sometimes fails. ClipFlow is a full-scale version of the pattern I use for those: take the slow work off the request, give every item a clear status, retry only what's worth retrying, and show the user progress as it happens. If your [MVP](/d/saas-mvp-freelance-developer) has a step like that, this is how I'd approach it.
