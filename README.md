# Agentic AI Learning

A practical TypeScript learning repository for building and understanding agentic AI applications with the Google Gemini API.

The examples progress from a basic model call to multi-turn chat, structured tool calling, and a simple agent execution loop.

## Examples

| Day | Topic | Run |
| --- | --- | --- |
| Day 01 | Basic Gemini API call | `npx tsx src/Day-01/index.ts` |
| Day 02 | Stateless calls, memory, and chat history | `npx tsx src/Day-02/memory.ts` / `npx tsx src/Day-02/chat-memory.ts` |
| Day 03 | Function calling and ticket tools | `npx tsx src/Day-03/index.ts` |
| Day 04 | Multi-tool agent execution loop | `npx tsx src/Day-04/index.ts` |

## What You Will Learn

- How to initialize the Google Gemini SDK in TypeScript
- How to generate model responses and inspect token usage
- The difference between stateless requests and stateful chat sessions
- How to define function declarations and validate tool arguments
- How to execute tool calls and send results back to the model
- How to build an agent loop that uses multiple tools until the goal is satisfied

## Prerequisites

- Node.js 20 or later
- A Google Gemini API key
- npm

## Setup

1. Clone the repository:

```bash
git clone https://github.com/Sagarsunil16/Agentic-AI-.git
cd Agentic-AI-
```

2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file in the repository root:

```dotenv
GEMINI_API_KEY=your_gemini_api_key
GEMINI_MODEL=gemini-2.5-flash
```

Replace `gemini-2.5-flash` with a Gemini model enabled for your API account.

## Running the Examples

Run any example with `tsx`:

```bash
npx tsx src/Day-01/index.ts
npx tsx src/Day-02/memory.ts
npx tsx src/Day-02/chat-memory.ts
npx tsx src/Day-03/index.ts
npx tsx src/Day-04/index.ts
```

The Day 04 agent uses the mock ticket data in `src/Day-04/tools.ts`. It can find a ticket assignee, retrieve that developer's tickets, and summarize the workload by status.

## Project Structure

```text
src/
  Day-01/  # Basic Gemini content generation
  Day-02/  # Context, memory, and chat history
  Day-03/  # Function calling and validated tool inputs
  Day-04/  # Multi-tool agent execution loop
  Day-05/  # Reserved for future lessons
```

## Technologies

- TypeScript
- Node.js
- Google Gemini SDK (`@google/genai`)
- Zod
- dotenv
- tsx

## Security

Never commit API keys or real credentials. The `.env` file is ignored by Git and should remain local.
