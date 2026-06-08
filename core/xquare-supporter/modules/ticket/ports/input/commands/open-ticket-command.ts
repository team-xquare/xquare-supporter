import type { AccountId } from "../../../../account/domain/account";
import type { TeamId } from "../../../../team/domain/team";
import type {
  XquareIssueFormFactory,
  XquareIssueFormSchema,
} from "../../../domain/form";
import type { Ticket } from "../../../domain/ticket";

/**
 * Creates a new support ticket with a form payload matched to the issue type.
 */
export type OpenTicketCommand<T extends keyof XquareIssueFormFactory> = {
  type: T;
  requesters: AccountId[];
  team: TeamId;
  form: XquareIssueFormSchema<T>;
};

/**
 * Handles ticket creation.
 */
export interface OpenTicketCommandHandler {
  execute<T extends keyof XquareIssueFormFactory>(
    command: OpenTicketCommand<T>,
  ): Promise<Ticket<T>>;
}
