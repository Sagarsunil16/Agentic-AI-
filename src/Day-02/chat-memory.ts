
import "dotenv/config";
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY!,
});

async function main() {
  const chat = ai.chats.create({
    model: process.env.GEMINI_MODEL!,
    config: {
      maxOutputTokens: 100,
    },
  });

  const first = await chat.sendMessage({
    message: "My name is Sagar. I am learning Agentic AI.",
  });

  console.log("Response 1:", first.text);

  const second = await chat.sendMessage({
    message: "What is my name and what am I learning?",
  });

  console.log("Response 2:", second.text);

  console.log("\nChat History:");
  console.dir(chat.getHistory(), { depth: null });

  console.log("\nToken Usage:");
  console.log(second.usageMetadata);
}

main().catch(console.error);
