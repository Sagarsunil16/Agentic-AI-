
import { createInterface } from "node:readline/promises";
import { stdin, stdout } from "node:process";
import { executeTool } from "./tools.js";

const readOnlyTools = new Set([
  "getTicketStatus",
  "getTicketsByAssignee",
]);

const approvalRequiredTools = new Set([
  "updateTicketStatus",
]);

async function requestApproval(
  name: string,
  args: unknown
): Promise<boolean> {
  const rl = createInterface({
    input: stdin,
    output: stdout,
  });

  try {
    console.log("\nHuman approval required");
    console.log("Tool:", name);
    console.log("Arguments:", JSON.stringify(args));

    const answer = await rl.question(
      "Approve this action? (yes/no): "
    );

    return answer.trim().toLowerCase() === "yes";
  } finally {
    rl.close();
  }
}

export async function executeWithGuardrails(
  name: string,
  args: unknown
) {
  if (readOnlyTools.has(name)) {
    return executeTool(name, args);
  }

  if (approvalRequiredTools.has(name)) {
    const approved = await requestApproval(name, args);

    if (!approved) {
      return {
        success: false,
        error: "Action rejected by user",
      };
    }

    return executeTool(name, args);
  }

  return {
    success: false,
    error: "Tool is not authorized",
  };
}
