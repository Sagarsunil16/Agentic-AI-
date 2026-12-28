
import "dotenv/config";
import { GoogleGenAI } from "@google/genai";
import { tools, executeTool } from "./tools.js";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY!,
});

const MAX_ITERATIONS = 5;

export async function runAgent(goal: string) {
  const chat = ai.chats.create({
    model: process.env.GEMINI_MODEL!,
    config: {
      tools,
      systemInstruction: `
        You are a software development assistant.

        Rules:
        - Use tools to retrieve ticket information.
        - Never invent ticket data.
        - Use multiple tools when necessary.
        - Stop when the user's goal is satisfied.
        - Keep the final answer concise.
      `,
      maxOutputTokens: 500,
    },
  });

  let response = await chat.sendMessage({
    message: goal,
  });

  let totalTokens = response.usageMetadata?.totalTokenCount ?? 0;

  for (let iteration = 1; iteration <= MAX_ITERATIONS; iteration++) {
    console.log(`\n--- Iteration ${iteration} ---`);

    const calls = response.functionCalls ?? [];

    if (calls.length === 0) {
      console.log("Total tokens:", totalTokens);

      if (!response.text) {
        throw new Error("Agent returned no final response");
      }

      return response.text;
    }

    const results = calls.map(call => {
      const name = call.name ?? "";

      console.log("Selected tool:", name);
      console.log("Arguments:", call.args);

      let result;

      try {
        result = executeTool(name, call.args);
      } catch (error) {
        result = {
          error: error instanceof Error
            ? error.message
            : "Tool execution failed",
        };
      }

      console.log("Tool result:", result);

      return {
        functionResponse: {
          name,
          ...(call.id ? { id: call.id } : {}),
          response: { result },
        },
      };
    });

    response = await chat.sendMessage({
      message: results,
    });

    totalTokens += response.usageMetadata?.totalTokenCount ?? 0;
  }

  console.log("Total tokens:", totalTokens);

  if (!(response.functionCalls?.length) && response.text) {
    return response.text;
  }

  throw new Error("Agent reached maximum iterations");
}
