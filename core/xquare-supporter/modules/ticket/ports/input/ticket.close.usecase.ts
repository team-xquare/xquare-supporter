import type { AnyTicket, TicketId } from "../../domain/ticket";

export type CloseTicketCommand = {
  ticketId: TicketId;
  closedAt?: Date;
};

export interface TicketCloseUseCase {
  close(command: CloseTicketCommand): Promise<AnyTicket>;
}
