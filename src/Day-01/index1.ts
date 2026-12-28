
import "dotenv/config";
import { GoogleGenAI, Type } from "@google/genai";
import { z } from "zod";
import { getTicketStatus } from "./tools.js";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY!,
});

const model = process.env.GEMINI_MODEL!;

const ticketArgsSchema = z.object({
  ticketId: z.string().regex(/^DEV-\d+$/),
});

const tools = [
  {
    functionDeclarations: [
      {
        name: "getTicketStatus",
        description:
          "Retrieves the status, title and assignee of a software ticket.",
        parameters: {
          type: Type.OBJECT,
          properties: {
            ticketId: {
              type: Type.STRING,
              description:
                "The ticket ID, for example DEV-101",
            },
          },
          required: ["ticketId"],
        },
      },
    ],
  },
];

async function main() {
  const chat = ai.chats.create({
    model,
    config: {
      tools,
      systemInstruction: `
        You are a software development assistant.
        Use the available tools to retrieve ticket data.
        Never invent ticket information.
        Keep responses concise.
      `,
      maxOutputTokens: 500,
    },
  });

  const response = await chat.sendMessage({
    message: "What is the status of DEV-101?",
  });

  const functionCalls = response.functionCalls ?? [];

  console.log("Function Calls:", functionCalls);

  if (functionCalls.length === 0) {
    console.log("AI Response:", response.text);
    return;
  }

  const results = functionCalls.map((call) => {
    if (call.name !== "getTicketStatus") {
      throw new Error("Unknown tool requested");
    }

    const args = ticketArgsSchema.parse(call.args);

    const result = getTicketStatus(args.ticketId);

    console.log("Tool Result:", result);

    return {
      functionResponse: {
        name: call.name,
        ...(call.id ? { id: call.id } : {}),
        response: { result },
      },
    };
  });

  const finalResponse = await chat.sendMessage({
    message: results,
  });

  console.log("Final AI Response:");
  console.log(finalResponse.text);
  console.log("Token Usage:");
  console.log(finalResponse.usageMetadata);
}

main().catch(console.error);
