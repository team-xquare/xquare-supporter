import { ASSOCIATED_PLATFORM } from "./platform";

export type AccountId = string;

export type Account = {
    _id: AccountId;
    number: number;
    name: string;
    description: string;
    associatedAccounts: {
        provider: ASSOCIATED_PLATFORM;
        providerAccountId: string;
    }[];
    createdAt: Date;
    updatedAt: Date;
}
