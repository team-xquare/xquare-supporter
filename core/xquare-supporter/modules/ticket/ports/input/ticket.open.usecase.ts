import type { AccountId } from "../../../account/domain/account";
import type { TeamId } from "../../../team/domain/team";
import type {
  XQUARE_ISSUE_FORM_FACTORY,
  XQUARE_ISSUE_FORM_SCHEMA,
} from "../../domain/form";
import type { Ticket } from "../../domain/ticket";

export type OpenTicketCommand<T extends keyof XQUARE_ISSUE_FORM_FACTORY> = {
  type: T;
  assignees: AccountId[];
  requesters: AccountId[];
  team: TeamId;
  form: XQUARE_ISSUE_FORM_SCHEMA<T>;
};

export interface TicketOpenUseCase {
  open<T extends keyof XQUARE_ISSUE_FORM_FACTORY>(
    command: OpenTicketCommand<T>,
  ): Promise<Ticket<T>>;
}
