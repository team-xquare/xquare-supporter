import type { AccountId } from "../../account/domain/account";

export type TeamId = string;

export type Team = {
    _id: TeamId;
    name: string;
    description: string;
    accounts: AccountId[];
}
