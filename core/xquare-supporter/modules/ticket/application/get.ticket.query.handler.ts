import type { AnyTicket } from "../domain/ticket";
import type {
  GetTicketQuery,
  GetTicketQueryHandler,
} from "../ports/input/queries/get.ticket.query";
import type { TicketQueryRepository } from "../ports/output/ticket.query.repository";

export class RepositoryGetTicketQueryHandler implements GetTicketQueryHandler {
  constructor(private readonly ticketQueryRepository: TicketQueryRepository) {}

  execute(query: GetTicketQuery): Promise<AnyTicket | null> {
    return this.ticketQueryRepository.findById(query.ticketId);
  }
}
