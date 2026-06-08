import type { XQUARE_ISSUE_FORM_FACTORY } from "../../domain/form";
import type { Ticket } from "../../domain/ticket";

export interface TicketCommandRepository {
  save<T extends keyof XQUARE_ISSUE_FORM_FACTORY>(ticket: Ticket<T>): Promise<Ticket<T>>;
}
