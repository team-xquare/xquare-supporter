import type { XquareIssueFormFactory } from "../domain/form";
import { XquareIssueStatus } from "../domain/status";
import type { AnyTicket, Ticket } from "../domain/ticket";
import type {
  AssignTicketCommand,
  AssignTicketCommandHandler,
} from "../ports/input/commands/assign-ticket-command";
import type {
  CancelTicketCommand,
  CancelTicketCommandHandler,
} from "../ports/input/commands/cancel-ticket-command";
import type {
  ChangeTicketStatusCommand,
  ChangeTicketStatusCommandHandler,
} from "../ports/input/commands/change-ticket-status-command";
import type {
  CloseTicketCommand,
  CloseTicketCommandHandler,
} from "../ports/input/commands/close-ticket-command";
import type {
  EditTicketCommand,
  EditTicketCommandHandler,
} from "../ports/input/commands/edit-ticket-command";
import type {
  OpenTicketCommand,
  OpenTicketCommandHandler,
} from "../ports/input/commands/open-ticket-command";
import type { TicketCommandRepository } from "../ports/output/ticket-command-repository";
import type { TicketQueryRepository } from "../ports/output/ticket-query-repository";

type TicketRepositories = {
  commandRepository: TicketCommandRepository;
  queryRepository: TicketQueryRepository;
};

async function getExistingTicket(
  ticketId: string,
  repository: TicketQueryRepository,
): Promise<AnyTicket> {
  const ticket = await repository.findById(ticketId);

  if (!ticket) {
    throw new Error(`Ticket not found: ${ticketId}`);
  }

  return ticket;
}

/**
 * Write-side handler that creates a support ticket.
 */
export class RepositoryOpenTicketCommandHandler
  implements OpenTicketCommandHandler
{
  constructor(private readonly commandRepository: TicketCommandRepository) {}

  execute<T extends keyof XquareIssueFormFactory>(
    command: OpenTicketCommand<T>,
  ): Promise<Ticket<T>> {
    const ticket: Ticket<T> = {
      _id: crypto.randomUUID(),
      type: command.type,
      status: XquareIssueStatus.Pending,
      assignees: [],
      requesters: command.requesters,
      team: command.team,
      form: command.form,
      openedAt: new Date(),
      closedAt: null,
    };

    return this.commandRepository.save(ticket);
  }
}

/**
 * Write-side handler that replaces ticket assignees.
 */
export class RepositoryAssignTicketCommandHandler
  implements AssignTicketCommandHandler
{
  constructor(private readonly repositories: TicketRepositories) {}

  async execute(command: AssignTicketCommand): Promise<AnyTicket> {
    const ticket = await getExistingTicket(
      command.ticketId,
      this.repositories.queryRepository,
    );

    return this.repositories.commandRepository.save({
      ...ticket,
      assignees: command.assignees,
    });
  }
}

/**
 * Write-side handler that updates ticket lifecycle status.
 */
export class RepositoryChangeTicketStatusCommandHandler
  implements ChangeTicketStatusCommandHandler
{
  constructor(private readonly repositories: TicketRepositories) {}

  async execute(command: ChangeTicketStatusCommand): Promise<AnyTicket> {
    const ticket = await getExistingTicket(
      command.ticketId,
      this.repositories.queryRepository,
    );

    return this.repositories.commandRepository.save({
      ...ticket,
      status: command.status,
    });
  }
}

/**
 * Write-side handler that closes a ticket as resolved.
 */
export class RepositoryCloseTicketCommandHandler
  implements CloseTicketCommandHandler
{
  constructor(private readonly repositories: TicketRepositories) {}

  async execute(command: CloseTicketCommand): Promise<AnyTicket> {
    const ticket = await getExistingTicket(
      command.ticketId,
      this.repositories.queryRepository,
    );

    return this.repositories.commandRepository.save({
      ...ticket,
      status: XquareIssueStatus.Resolved,
      closedAt: command.closedAt ?? new Date(),
    });
  }
}

/**
 * Write-side handler that cancels a ticket.
 */
export class RepositoryCancelTicketCommandHandler
  implements CancelTicketCommandHandler
{
  constructor(private readonly repositories: TicketRepositories) {}

  async execute(command: CancelTicketCommand): Promise<AnyTicket> {
    const ticket = await getExistingTicket(
      command.ticketId,
      this.repositories.queryRepository,
    );

    return this.repositories.commandRepository.save({
      ...ticket,
      status: XquareIssueStatus.Canceled,
      closedAt: command.canceledAt ?? new Date(),
    });
  }
}

/**
 * Write-side handler that patches mutable ticket fields.
 */
export class RepositoryEditTicketCommandHandler
  implements EditTicketCommandHandler
{
  constructor(private readonly repositories: TicketRepositories) {}

  async execute<T extends keyof XquareIssueFormFactory>(
    command: EditTicketCommand<T>,
  ): Promise<Ticket<T>> {
    const ticket = (await getExistingTicket(
      command.ticketId,
      this.repositories.queryRepository,
    )) as Ticket<T>;

    return this.repositories.commandRepository.save({
      ...ticket,
      assignees: command.assignees ?? ticket.assignees,
      requesters: command.requesters ?? ticket.requesters,
      team: command.team ?? ticket.team,
      form: {
        ...ticket.form,
        ...command.form,
      },
    });
  }
}
