import type { AssociatedPlatform } from "./platform";

/** Stable identifier for a supporter account. */
export type AccountId = string;

/**
 * Supporter account profile shared by platform adapters and ticket ownership.
 */
export type Account = {
  _id: AccountId;
  number: number;
  name: string;
  description: string;
  associatedAccounts: {
    provider: AssociatedPlatform;
    providerAccountId: string;
  }[];
  createdAt: Date;
  updatedAt: Date;
};
