import type { AnyTicket, TicketId } from "../../../domain/ticket";

export type CloseTicketCommand = {
  ticketId: TicketId;
  closedAt?: Date;
};

export interface TicketCloseCommandHandler {
  execute(command: CloseTicketCommand): Promise<AnyTicket>;
}
