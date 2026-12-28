
import "dotenv/config";
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY!,
});

const model = process.env.GEMINI_MODEL!;

async function main() {
  const first = await ai.models.generateContent({
    model,
    contents: "My name is Sagar. I am learning Agentic AI.",
    config: { maxOutputTokens: 100 },
  });

  console.log("Response 1:", first.text);

  const second = await ai.models.generateContent({
    model,
    contents: "What is my name and what am I learning?",
    config: { maxOutputTokens: 100 },
  });

  console.log("Response 2:", second.text);
}

main().catch(console.error);
