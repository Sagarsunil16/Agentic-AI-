
import "dotenv/config";
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY!,
});

async function main() {
  const response = await ai.models.generateContent({
    model: process.env.GEMINI_MODEL!,
    contents: "Explain dependency injection.",
    config: {
      systemInstruction: `
        You are a software architect.
        Explain concepts using enterprise architecture.
        Focus on scalability and maintainability.
        Keep responses under 100 words.

        Rules:
        - Use simple language.
        - Provide one practical example.
        - Keep responses under 100 words.
        - Avoid unnecessary theory.
      `,
      maxOutputTokens: 300,
    },
  });

  console.log(response.text);
  console.log(response.usageMetadata);
}

main().catch(console.error);
