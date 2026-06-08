import type { AccountId } from "../../account/domain/account";
import type { TeamId } from "../../team/domain/team";
import type { XquareIssueFormFactory, XquareIssueFormSchema } from "./form";
import type { XquareIssueStatus } from "./status";

/** Stable identifier for a support ticket. */
export type TicketId = string;

/**
 * Support ticket whose form shape is derived from its issue type.
 */
export type Ticket<T extends keyof XquareIssueFormFactory> = {
  /** Unique ticket identifier. */
  _id: TicketId;
  /** Issue type that determines the strongly typed form payload. */
  type: T;
  status: XquareIssueStatus;
  /** Accounts responsible for handling the ticket. */
  assignees: AccountId[];
  /** Accounts that requested or reported the ticket. */
  requesters: AccountId[];
  team: TeamId;
  /** Issue-specific form payload. */
  form: XquareIssueFormSchema<T>;
  /** Date and time when the ticket was opened. */
  openedAt: Date;
  /** Date and time when the ticket was closed, or null if it is still open. */
  closedAt: Date | null;
};

export type AnyTicket = Ticket<keyof XquareIssueFormFactory>;
