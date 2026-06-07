import type { AnyTicket, TicketId } from "../../domain/ticket";

export type CancelTicketCommand = {
  ticketId: TicketId;
  canceledAt?: Date;
};

export interface TicketCancelUseCase {
  cancel(command: CancelTicketCommand): Promise<AnyTicket>;
}
