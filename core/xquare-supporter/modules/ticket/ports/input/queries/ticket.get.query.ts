import type { AnyTicket, TicketId } from "../../../domain/ticket";

export type GetTicketQuery = {
  ticketId: TicketId;
};

export interface TicketGetQueryHandler {
  execute(query: GetTicketQuery): Promise<AnyTicket | null>;
}
