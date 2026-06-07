import type { AnyTicket } from "../../../domain/ticket";
import type { TicketQueryCriteria } from "../../../domain/query";

export type ListTicketsQuery = TicketQueryCriteria;

export interface TicketListQueryHandler {
  execute(query?: ListTicketsQuery): Promise<AnyTicket[]>;
}
