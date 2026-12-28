
import { Type } from "@google/genai";
import { z } from "zod";

const tickets = [
  {
    id: "DEV-101",
    title: "Implement authentication",
    status: "In Progress",
    assignee: "Alice",
  },
  {
    id: "DEV-102",
    title: "Fix payment API",
    status: "Completed",
    assignee: "Bob",
  },
  {
    id: "DEV-103",
    title: "Implement notifications",
    status: "Pending",
    assignee: "Alice",
  },
  {
    id: "DEV-104",
    title: "Write unit tests",
    status: "Completed",
    assignee: "Alice",
  },
];

export function getTicketStatus(ticketId: string) {
  return tickets.find(t => t.id === ticketId)
    ?? { error: "Ticket not found" };
}

export function getTicketsByAssignee(assignee: string) {
  return tickets.filter(
    t => t.assignee.toLowerCase() === assignee.toLowerCase()
  );
}

export const tools = [
  {
    functionDeclarations: [
      {
        name: "getTicketStatus",
        description: "Get ticket details including its assignee.",
        parameters: {
          type: Type.OBJECT,
          properties: {
            ticketId: { type: Type.STRING },
          },
          required: ["ticketId"],
        },
      },
      {
        name: "getTicketsByAssignee",
        description: "Retrieve all tickets assigned to a developer.",
        parameters: {
          type: Type.OBJECT,
          properties: {
            assignee: { type: Type.STRING },
          },
          required: ["assignee"],
        },
      },


{
  name: "updateTicketStatus",
  description: "Update the status of an existing ticket.",
  parameters: {
    type: Type.OBJECT,
    properties: {
      ticketId: {
        type: Type.STRING,
      },
      status: {
        type: Type.STRING,
        enum: [
          "Pending",
          "In Progress",
          "Completed",
        ],
      },
    },
    required: ["ticketId", "status"],
  },
},

    ],
  },
];

export function executeTool(name: string, args: unknown) {
  switch (name) {
    case "getTicketStatus": {
      const input = z.object({
        ticketId: z.string().regex(/^DEV-\d+$/),
      }).parse(args);

      return getTicketStatus(input.ticketId);
    }

    case "getTicketsByAssignee": {
      const input = z.object({
        assignee: z.string().min(1),
      }).parse(args);

      return getTicketsByAssignee(input.assignee);
    }


case "updateTicketStatus": {
  const input = z.object({
    ticketId: z.string().regex(/^DEV-\d+$/),
    status: z.enum([
      "Pending",
      "In Progress",
      "Completed",
    ]),
  }).parse(args);

  return updateTicketStatus(
    input.ticketId,
    input.status
  );
}


    default:
      throw new Error(`Unknown tool: ${name}`);
  }
}



export function updateTicketStatus(
  ticketId: string,
  status: string
) {
  const ticket = tickets.find(t => t.id === ticketId);

  if (!ticket) {
    return { error: "Ticket not found" };
  }

  const previousStatus = ticket.status;

  ticket.status = status;

  return {
    success: true,
    ticketId,
    previousStatus,
    newStatus: status,
  };
}
