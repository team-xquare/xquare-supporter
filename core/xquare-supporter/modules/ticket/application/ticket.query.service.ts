import type { AnyTicket } from "../domain/ticket";
import type {
  GetTicketQuery,
  TicketGetQueryHandler,
} from "../ports/input/queries/ticket.get.query";
import type {
  ListTicketsQuery,
  TicketListQueryHandler,
} from "../ports/input/queries/ticket.list.query";
import type { TicketQueryRepository } from "../ports/output/ticket.query.repository";

export class RepositoryTicketGetQueryHandler implements TicketGetQueryHandler {
  constructor(private readonly ticketQueryRepository: TicketQueryRepository) {}

  execute(query: GetTicketQuery): Promise<AnyTicket | null> {
    return this.ticketQueryRepository.findById(query.ticketId);
  }
}

export class RepositoryTicketListQueryHandler implements TicketListQueryHandler {
  constructor(private readonly ticketQueryRepository: TicketQueryRepository) {}

  execute(query?: ListTicketsQuery): Promise<AnyTicket[]> {
    return this.ticketQueryRepository.findMany(query);
  }
}
