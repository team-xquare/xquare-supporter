import type { AccountId } from "../../account/domain/account";
import type { TeamId } from "../../team/domain/team";
import type { XQUARE_ISSUE_FORM_FACTORY } from "./form";
import type { XQUARE_ISSUE_STATUS } from "./status";

export type TicketQueryCriteria = {
  type?: keyof XQUARE_ISSUE_FORM_FACTORY;
  status?: XQUARE_ISSUE_STATUS;
  assignee?: AccountId;
  requester?: AccountId;
  team?: TeamId;
};
