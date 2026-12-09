## The problem

Businesses keep answers in PDFs: policies, manuals, contracts and reports. Finding one answer means opening files and searching by keyword, which misses anything phrased differently.

DocSense lets you upload PDFs and ask questions in plain language. It finds the passages that answer the question, whatever words they use, and writes an answer from them, with each passage labelled by its page.

## What I built

- **Uploads with live progress:** upload a PDF and watch it being processed, chunk by chunk.
- **Search by meaning:** questions are matched to passages by what they mean, not just the words they share.
- **Chat:** answers stream in word by word, using the document and the last few messages of the conversation.
- **Shareable chats:** send a link to a conversation.
- **Accounts:** email and password, Google sign-in, one-time email codes and password reset.

## How it works

**When you upload a PDF:**

1. The API saves the file, creates a record marked "pending", and queues a job. You get a reply straight away.
2. A background worker reads the PDF and splits it into passages of about 800 tokens, each overlapping the last by 120 so no sentence is cut off from its context.
3. Each passage is converted into an embedding, a list of numbers that represents its meaning, and saved in PostgreSQL.
4. After each passage, the worker sends a progress update, which the browser shows live.

**When you ask a question:**

1. The question is converted into an embedding the same way.
2. The database finds the five passages closest in meaning.
3. Those passages, labelled with their page numbers, go to the language model along with the last 10 messages.
4. The answer streams back to your screen and is saved with the chat.

This approach is called retrieval-augmented generation, or RAG. I explain it without the jargon in [AI chatbots for business documents](/d/ai-chatbot-for-business-documents).

## Decisions and trade-offs

**A job queue for processing.** One PDF can mean dozens of calls to the embedding service, and that service limits how fast you can call it. Doing this during the upload request would time out. BullMQ retries rate-limited calls with a growing delay, keeps failed jobs with their full error for inspection, and runs on Redis, which the app already used for live updates. If a job is lost, the user can re-upload, so Redis's weaker delivery guarantees were acceptable.

**Vectors in PostgreSQL, not a separate database.** Dedicated vector databases have more features, but they're another service to run and pay for. Using the pgvector extension keeps documents, passages and users in one database, so a single query can check permissions and find passages at the same time. All vector queries sit behind one file, so moving to a dedicated service later would be a contained change.

**Drizzle instead of Prisma.** Vector search needs custom SQL. Drizzle lets me write it directly, readably and with type checks, where Prisma needed workarounds.

**Overlapping passages.** Splitting a document at fixed points can cut an answer in half. The 120-token overlap means a passage near a boundary still carries the sentences around it.

## Built with

Next.js 16 and React 19, an Express 5 API on Bun, BullMQ workers on Redis, PostgreSQL with pgvector through Drizzle, LangChain for PDF parsing and splitting, NVIDIA embeddings, and MinIO for file storage. It's deployed with Docker Compose behind Nginx, and the [source is on GitHub](https://github.com/VedantBhawsar/DocSense).

## What this means for your project

An AI assistant that answers from your own documents is one of the most useful AI features a business can add, and one of the easiest to get wrong. The quality depends far more on how documents are split, searched and cited than on which model you pick. DocSense is where I worked through those choices. If you're considering one, start with my guide to [AI chatbots for business documents](/d/ai-chatbot-for-business-documents).
