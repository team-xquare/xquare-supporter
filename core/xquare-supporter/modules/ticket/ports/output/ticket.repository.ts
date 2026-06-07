import type { AccountId } from "../../../account/domain/account";
import type { TeamId } from "../../../team/domain/team";
import type { XQUARE_ISSUE_FORM_FACTORY } from "../../domain/form";
import type { XQUARE_ISSUE_STATUS } from "../../domain/status";
import type { AnyTicket, Ticket, TicketId } from "../../domain/ticket";

export type TicketListCriteria = {
  type?: keyof XQUARE_ISSUE_FORM_FACTORY;
  status?: XQUARE_ISSUE_STATUS;
  assignee?: AccountId;
  requester?: AccountId;
  team?: TeamId;
};

export interface TicketRepository {
  save<T extends keyof XQUARE_ISSUE_FORM_FACTORY>(ticket: Ticket<T>): Promise<Ticket<T>>;
  findById(ticketId: TicketId): Promise<AnyTicket | null>;
  findMany(criteria?: TicketListCriteria): Promise<AnyTicket[]>;
}
