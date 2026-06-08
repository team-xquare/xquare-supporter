import type {
  AnyTicket,
  Ticket,
  TicketCommandRepository,
  TicketId,
  TicketQueryCriteria,
  TicketQueryRepository,
  XquareIssueFormFactory,
} from "@xquare/supporter-core";

/**
 * Process-local ticket repository used by the Discord runtime until a durable
 * output adapter is wired in.
 */
export class InMemoryTicketRepository
  implements TicketCommandRepository, TicketQueryRepository
{
  private readonly ticketsById = new Map<TicketId, AnyTicket>();

  async save<T extends keyof XquareIssueFormFactory>(
    ticket: Ticket<T>,
  ): Promise<Ticket<T>> {
    this.ticketsById.set(ticket._id, ticket);
    return ticket;
  }

  async findById(ticketId: TicketId): Promise<AnyTicket | null> {
    return this.ticketsById.get(ticketId) ?? null;
  }

  async findMany(criteria?: TicketQueryCriteria): Promise<AnyTicket[]> {
    const tickets = [...this.ticketsById.values()];

    if (!criteria) {
      return tickets;
    }

    return tickets.filter((ticket) => {
      if (criteria.type && ticket.type !== criteria.type) {
        return false;
      }

      if (criteria.status && ticket.status !== criteria.status) {
        return false;
      }

      if (criteria.assignee && !ticket.assignees.includes(criteria.assignee)) {
        return false;
      }

      if (criteria.requester && !ticket.requesters.includes(criteria.requester)) {
        return false;
      }

      if (criteria.team && ticket.team !== criteria.team) {
        return false;
      }

      return true;
    });
  }
}
