import type { AnyTicket } from "../../../domain/ticket";
import type { TicketQueryCriteria } from "../../../domain/query";

/**
 * Reads tickets matching optional criteria. An omitted query means no filters.
 */
export type ListTicketsQuery = TicketQueryCriteria;

/**
 * Handles ticket list queries.
 */
export interface ListTicketsQueryHandler {
  execute(query?: ListTicketsQuery): Promise<AnyTicket[]>;
}
