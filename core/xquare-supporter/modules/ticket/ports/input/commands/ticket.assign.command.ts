import type { AccountId } from "../../../../account/domain/account";
import type { AnyTicket, TicketId } from "../../../domain/ticket";

export type AssignTicketCommand = {
  ticketId: TicketId;
  assignees: AccountId[];
};

export interface TicketAssignCommandHandler {
  execute(command: AssignTicketCommand): Promise<AnyTicket>;
}
