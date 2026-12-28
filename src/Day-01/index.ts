
import "dotenv/config";
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

async function main() {
  const response = await ai.models.generateContent({
    model: process.env.GEMINI_MODEL!,
    contents: `
      Explain Agentic AI to a TypeScript developer
      with a simple real-world example.
    `,
    config: {
      maxOutputTokens: 500,
    },
  });

  console.log("AI Response:");
  console.log(response.text);

  console.log("Token Usage:");
  console.log(response.usageMetadata);
}

main().catch(console.error);
