import type { AccountId } from "../../../../account/domain/account";
import type { TeamId } from "../../../../team/domain/team";
import type {
  XQUARE_ISSUE_FORM_FACTORY,
  XQUARE_ISSUE_FORM_SCHEMA,
} from "../../../domain/form";
import type { Ticket, TicketId } from "../../../domain/ticket";

export type EditTicketCommand<T extends keyof XQUARE_ISSUE_FORM_FACTORY> = {
  ticketId: TicketId;
  assignees?: AccountId[];
  requesters?: AccountId[];
  team?: TeamId;
  form?: Partial<XQUARE_ISSUE_FORM_SCHEMA<T>>;
};

export interface EditTicketCommandHandler {
  execute<T extends keyof XQUARE_ISSUE_FORM_FACTORY>(
    command: EditTicketCommand<T>,
  ): Promise<Ticket<T>>;
}
