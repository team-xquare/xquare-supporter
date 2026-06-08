import type { XquareIssueFormFactory } from "../../domain/form";
import type { Ticket } from "../../domain/ticket";

/**
 * Write-side persistence contract for ticket state changes.
 */
export interface TicketCommandRepository {
  save<T extends keyof XquareIssueFormFactory>(
    ticket: Ticket<T>,
  ): Promise<Ticket<T>>;
}
