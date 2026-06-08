import type { AccountId } from "../../account/domain/account";

/** Stable identifier for a supporter team. */
export type TeamId = string;

/**
 * Team that owns or receives support tickets.
 */
export type Team = {
  _id: TeamId;
  name: string;
  description: string;
  accounts: AccountId[];
};
