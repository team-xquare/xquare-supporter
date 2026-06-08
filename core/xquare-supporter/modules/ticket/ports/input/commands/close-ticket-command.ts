import type { AnyTicket, TicketId } from "../../../domain/ticket";

/**
 * Requests that a ticket be marked complete at the provided close time.
 */
export type CloseTicketCommand = {
  ticketId: TicketId;
  closedAt?: Date;
};

/**
 * Handles successful ticket closure.
 */
export interface CloseTicketCommandHandler {
  execute(command: CloseTicketCommand): Promise<AnyTicket>;
}
