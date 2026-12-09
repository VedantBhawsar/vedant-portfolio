An AI chatbot that answers from your own documents has two parts: search that finds the right passages, and a language model that writes an answer from them. When the answers are bad, look at the search first.

This approach is called RAG, short for retrieval-augmented generation. I built [DocSense](https://github.com/VedantBhawsar/DocSense), an open-source app for asking questions about PDFs, and this guide covers what to know before you pay someone to build one for you.

## Do you need one?

| Situation | Better option |
| --- | --- |
| Twenty common questions | A good FAQ page |
| People can't find the right document | Better search |
| Hundreds of pages, questions phrased many ways | A document chatbot |
| Answers depend on live data such as order status | An integration with that system |
| A wrong answer could hurt someone | A person, perhaps helped by search |

Try the cheap version first. Put ten real questions and the matching documents into an existing AI assistant, as long as your privacy rules allow it. If the answers are poor there, a custom build has the same problem to solve.

## How it works

1. **Split** each document into short passages.
2. **Convert** every passage into numbers that represent its meaning, called an embedding.
3. **Store** them in a database that can search by similarity.
4. **Find** the closest passages when somebody asks a question.
5. **Answer** by giving the model those passages and the question.

DocSense uses passages of 800 tokens (a few paragraphs) with an overlap of 120, so a sentence cut at one boundary usually appears whole in the next passage. For a question about one document, it passes the five closest passages to the model. Those are starting points. The right values depend on your documents.

## A real problem: the index that never existed

DocSense stores embeddings in PostgreSQL with [pgvector](https://github.com/pgvector/pgvector). I planned a fast HNSW index for the similarity search. The migration failed every time, because pgvector's HNSW index supports at most 2,000 dimensions for its standard vector type, and the embeddings I used have 4,096.

Search still works, because PostgreSQL can compare every passage directly. That's fine for a small library and slows down as it grows. The lesson: choose the embedding model and the database index together, before loading any data. Changing the model later means processing every document again.

## What drives the cost

- **Document quality.** Clean text is easy. Scans, tables and multi-column layouts take real work.
- **Permissions.** If staff and customers may see different documents, every search has to respect that, just as a [multi-tenant SaaS](/d/multi-tenant-saas-explained) keeps customers apart.
- **Updates.** Somebody has to replace old versions, or the bot will quote last year's policy.
- **Where it lives.** A web page is simpler than WhatsApp, Slack and your help desk together.
- **Running costs.** You pay the model provider for usage, plus hosting. Ask for an estimate per 1,000 questions.

## Test it before you trust it

Write 30 real questions before development starts, each with the correct answer and its source page. Include five that your documents can't answer.

Then score each version:

| Check | What you want |
| --- | --- |
| Right passage found | Nearly always |
| Answer matches the source | Nearly always |
| Says "I don't know" when it should | All five |
| Links to the source | Every time |

When an answer is wrong, look at which passages were found. If the right one is missing, no amount of prompt changes will fix it.

## Protect your data

- Find out which company processes your documents, where, and whether it trains on them.
- Enforce permissions in the database query. Never rely on an instruction to the model.
- Treat uploaded documents as untrusted. A file can contain text that tries to give the model orders.
- Remove personal details the bot doesn't need.

## A sensible first version

One set of documents, one group of users, answers with source links, and a "this was wrong" button. Run it with your own team for two weeks and read the questions people ask.

For phone calls rather than text, see [AI voice agents](/d/ai-voice-agent-for-business).

You'll learn which documents are missing, which is useful even if you never build version two. To plan the work, see [how to scope an MVP with a freelance developer](/d/saas-mvp-freelance-developer).
