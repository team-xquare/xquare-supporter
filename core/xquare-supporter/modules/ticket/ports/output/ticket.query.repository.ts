import type { TicketQueryCriteria } from "../../domain/query";
import type { AnyTicket, TicketId } from "../../domain/ticket";

export interface TicketQueryRepository {
  findById(ticketId: TicketId): Promise<AnyTicket | null>;
  findMany(criteria?: TicketQueryCriteria): Promise<AnyTicket[]>;
}
