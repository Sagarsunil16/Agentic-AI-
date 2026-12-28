
import { runAgent } from "./agent.js";

async function main() {
  const goal = `
  Retrieve the status of DEV-101.
  Update its status to Completed.
  Report whether the update succeeded.
`;

  console.log("Agent Goal:", goal);

  const result = await runAgent(goal);

  console.log("\nFinal Agent Response:");
  console.log(result);
}

main().catch(console.error);
