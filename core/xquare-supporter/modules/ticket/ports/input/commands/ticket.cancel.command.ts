import type { AnyTicket, TicketId } from "../../../domain/ticket";

export type CancelTicketCommand = {
  ticketId: TicketId;
  canceledAt?: Date;
};

export interface TicketCancelCommandHandler {
  execute(command: CancelTicketCommand): Promise<AnyTicket>;
}
