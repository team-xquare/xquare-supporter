import type { AnyTicket, TicketId } from "../domain/ticket";
import type {
  TicketListCriteria,
  TicketRepository,
} from "../ports/output/ticket.repository";

export type GetTicketQuery = {
  ticketId: TicketId;
};

export interface TicketQueryService {
  getTicket(query: GetTicketQuery): Promise<AnyTicket | null>;
  listTickets(criteria?: TicketListCriteria): Promise<AnyTicket[]>;
}

export class RepositoryTicketQueryService implements TicketQueryService {
  constructor(private readonly ticketRepository: TicketRepository) {}

  getTicket(query: GetTicketQuery): Promise<AnyTicket | null> {
    return this.ticketRepository.findById(query.ticketId);
  }

  listTickets(criteria?: TicketListCriteria): Promise<AnyTicket[]> {
    return this.ticketRepository.findMany(criteria);
  }
}
