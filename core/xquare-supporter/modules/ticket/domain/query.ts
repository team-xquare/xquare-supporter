import type { AccountId } from "../../account/domain/account";
import type { TeamId } from "../../team/domain/team";
import type { XquareIssueFormFactory } from "./form";
import type { XquareIssueStatus } from "./status";

/**
 * Optional filters used by read-side ticket queries.
 */
export type TicketQueryCriteria = {
  type?: keyof XquareIssueFormFactory;
  status?: XquareIssueStatus;
  assignee?: AccountId;
  requester?: AccountId;
  team?: TeamId;
};
