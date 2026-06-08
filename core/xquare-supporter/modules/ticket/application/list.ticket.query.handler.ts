import type { AnyTicket } from "../domain/ticket";
import type {
  ListTicketsQuery,
  ListTicketsQueryHandler,
} from "../ports/input/queries/list.ticket.query";
import type { TicketQueryRepository } from "../ports/output/ticket.query.repository";

export class RepositoryListTicketsQueryHandler implements ListTicketsQueryHandler {
  constructor(private readonly ticketQueryRepository: TicketQueryRepository) {}

  execute(query?: ListTicketsQuery): Promise<AnyTicket[]> {
    return this.ticketQueryRepository.findMany(query);
  }
}
