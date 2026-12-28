
import "dotenv/config";
import { GoogleGenAI, type Part } from "@google/genai";
import { tools } from "./tools.js";
import { executeWithGuardrails } from "./guardrails.js";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY!,
});

const MAX_ITERATIONS = 5;
const MAX_TOTAL_TOKENS = 3000;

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
        - Never claim an update succeeded unless
          the tool result confirms success.
        - If the user rejects an action, do not retry it.
        - Report rejected actions honestly.
      `,
      maxOutputTokens: 500,
    },
  });

  let response = await chat.sendMessage({
    message: goal,
  });

  let totalTokens =
    response.usageMetadata?.totalTokenCount ?? 0;

  let writeActionsBlocked = false;

  for (
    let iteration = 1;
    iteration <= MAX_ITERATIONS;
    iteration++
  ) {
    console.log(`\n--- Iteration ${iteration} ---`);
    console.log("Tokens consumed:", totalTokens);

    // Guardrail: Check budget every iteration
    if (totalTokens >= MAX_TOTAL_TOKENS) {
      throw new Error("Agent token budget exceeded");
    }

    const calls = response.functionCalls ?? [];

    if (calls.length === 0) {
      console.log("Total tokens:", totalTokens);

      if (!response.text) {
        throw new Error("Agent returned no final response");
      }

      return response.text;
    }

    const results: Part[] = [];

    for (const call of calls) {
      const name = call.name ?? "";

      console.log("Selected tool:", name);
      console.log("Arguments:", call.args);

      let result;

      try {
        if (
          writeActionsBlocked &&
          name === "updateTicketStatus"
        ) {
          result = {
            success: false,
            error: "Write actions blocked after user rejection",
          };
        } else {
          result = await executeWithGuardrails(
            name,
            call.args
          );
        }

        if (
          result &&
          "error" in result &&
          result.error === "Action rejected by user"
        ) {
          writeActionsBlocked = true;
        }
      } catch (error) {
        result = {
          success: false,
          error:
            error instanceof Error
              ? error.message
              : "Tool execution failed",
        };
      }

      console.log("Tool result:", result);

      results.push({
        functionResponse: {
          name,
          ...(call.id ? { id: call.id } : {}),
          response: { result },
        },
      });
    }

    response = await chat.sendMessage({
      message: results,
    });

    totalTokens +=
      response.usageMetadata?.totalTokenCount ?? 0;

    // Guardrail: Check usage after each API request
    if (totalTokens >= MAX_TOTAL_TOKENS) {
      throw new Error("Agent token budget exceeded");
    }
  }

  console.log("Total tokens:", totalTokens);

  if (!(response.functionCalls?.length) && response.text) {
    return response.text;
  }

  throw new Error("Agent reached maximum iterations");
}
