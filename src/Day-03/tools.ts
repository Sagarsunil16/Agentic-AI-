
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
    title: "Implement notification service",
    status: "Pending",
    assignee: "Charlie",
  },
];

export function getTicketStatus(ticketId: string) {
  const ticket = tickets.find(
    (t) => t.id === ticketId
  );

  if (!ticket) {
    return { error: "Ticket not found" };
  }

  return ticket;
}
