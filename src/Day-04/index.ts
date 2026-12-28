
import { runAgent } from "./agent.js";

async function main() {
  const goal = `
    Find the assignee of DEV-101.
    Retrieve all tickets assigned to that developer.
    Summarize their workload by status.
  `;

  console.log("Agent Goal:", goal);

  const result = await runAgent(goal);

  console.log("\nFinal Agent Response:");
  console.log(result);
}

main().catch(console.error);
