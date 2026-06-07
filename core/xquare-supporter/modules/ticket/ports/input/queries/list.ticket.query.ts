import type { AnyTicket } from "../../../domain/ticket";
import type { TicketQueryCriteria } from "../../../domain/query";

export type ListTicketsQuery = TicketQueryCriteria;

export interface ListTicketsQueryHandler {
  execute(query?: ListTicketsQuery): Promise<AnyTicket[]>;
}
