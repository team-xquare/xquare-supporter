import type { TicketQueryCriteria } from "../../domain/query";
import type { AnyTicket, TicketId } from "../../domain/ticket";

/**
 * Read-side persistence contract for ticket lookup and filtering.
 */
export interface TicketQueryRepository {
  findById(ticketId: TicketId): Promise<AnyTicket | null>;
  findMany(criteria?: TicketQueryCriteria): Promise<AnyTicket[]>;
}
