import type { AccountId } from "../../account/domain/account";
import type { TeamId } from "../../team/domain/team";
import type { XQUARE_ISSUE_FORM_FACTORY, XQUARE_ISSUE_FORM_SCHEMA } from "./form";
import { XQUARE_ISSUE_STATUS } from "./status";

export type TicketId = string;

export type Ticket<T extends keyof XQUARE_ISSUE_FORM_FACTORY> = {
  _id: TicketId;                            // Unique ticket identifier.
  type: T;                                  // Issue type that determines the form shape.
  status: XQUARE_ISSUE_STATUS;
  assignees: AccountId[];                   // Users responsible for handling the ticket.
  requesters: AccountId[];                  // Users who requested or reported the ticket.
  team: TeamId;
  form: XQUARE_ISSUE_FORM_SCHEMA<T>;        // Issue-specific form payload.
  openedAt: Date;                           // Date and time when the ticket was opened.
  closedAt: Date | null;                    // Date and time when the ticket was closed, or null if open.
};

export type AnyTicket = Ticket<keyof XQUARE_ISSUE_FORM_FACTORY>;
