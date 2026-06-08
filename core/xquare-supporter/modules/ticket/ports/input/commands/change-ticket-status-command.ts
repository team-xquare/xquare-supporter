import type { XquareIssueStatus } from "../../../domain/status";
import type { AnyTicket, TicketId } from "../../../domain/ticket";

/**
 * Requests a lifecycle status change for an existing ticket.
 */
export type ChangeTicketStatusCommand = {
  ticketId: TicketId;
  status: XquareIssueStatus;
};

/**
 * Handles ticket lifecycle status changes.
 */
export interface ChangeTicketStatusCommandHandler {
  execute(command: ChangeTicketStatusCommand): Promise<AnyTicket>;
}
