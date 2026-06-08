import type { AnyTicket, TicketId } from "../../../domain/ticket";

export type CancelTicketCommand = {
  ticketId: TicketId;
  canceledAt?: Date;
};

export interface CancelTicketCommandHandler {
  execute(command: CancelTicketCommand): Promise<AnyTicket>;
}
