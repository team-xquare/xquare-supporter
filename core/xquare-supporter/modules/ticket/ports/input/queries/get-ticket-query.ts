import type { AnyTicket, TicketId } from "../../../domain/ticket";

/**
 * Reads one ticket by its unique identifier.
 */
export type GetTicketQuery = {
  ticketId: TicketId;
};

/**
 * Handles single-ticket lookup queries.
 */
export interface GetTicketQueryHandler {
  execute(query: GetTicketQuery): Promise<AnyTicket | null>;
}
