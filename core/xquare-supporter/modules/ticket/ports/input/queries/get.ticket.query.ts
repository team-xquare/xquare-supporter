import type { AnyTicket, TicketId } from "../../../domain/ticket";

export type GetTicketQuery = {
  ticketId: TicketId;
};

export interface GetTicketQueryHandler {
  execute(query: GetTicketQuery): Promise<AnyTicket | null>;
}
