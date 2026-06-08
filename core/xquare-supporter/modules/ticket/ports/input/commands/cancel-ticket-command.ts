import type { AnyTicket, TicketId } from "../../../domain/ticket";

/**
 * Requests cancellation of a ticket that should no longer be processed.
 */
export type CancelTicketCommand = {
  ticketId: TicketId;
  canceledAt?: Date;
};

/**
 * Handles ticket cancellation.
 */
export interface CancelTicketCommandHandler {
  execute(command: CancelTicketCommand): Promise<AnyTicket>;
}
