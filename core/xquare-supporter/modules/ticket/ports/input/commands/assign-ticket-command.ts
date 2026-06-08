import type { AccountId } from "../../../../account/domain/account";
import type { AnyTicket, TicketId } from "../../../domain/ticket";

/**
 * Replaces the ticket assignee set with the provided account IDs.
 */
export type AssignTicketCommand = {
  ticketId: TicketId;
  assignees: AccountId[];
};

/**
 * Handles assignment changes for an existing ticket.
 */
export interface AssignTicketCommandHandler {
  execute(command: AssignTicketCommand): Promise<AnyTicket>;
}
