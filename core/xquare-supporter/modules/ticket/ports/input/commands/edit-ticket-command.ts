import type { AccountId } from "../../../../account/domain/account";
import type { TeamId } from "../../../../team/domain/team";
import type {
  XquareIssueFormFactory,
  XquareIssueFormSchema,
} from "../../../domain/form";
import type { Ticket, TicketId } from "../../../domain/ticket";

/**
 * Partially updates mutable ticket fields while preserving the issue type.
 */
export type EditTicketCommand<T extends keyof XquareIssueFormFactory> = {
  ticketId: TicketId;
  assignees?: AccountId[];
  requesters?: AccountId[];
  team?: TeamId;
  form?: Partial<XquareIssueFormSchema<T>>;
};

/**
 * Handles edits for a ticket with an issue-type-specific form payload.
 */
export interface EditTicketCommandHandler {
  execute<T extends keyof XquareIssueFormFactory>(
    command: EditTicketCommand<T>,
  ): Promise<Ticket<T>>;
}
