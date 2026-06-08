import {
  RepositoryAssignTicketCommandHandler,
  RepositoryCancelTicketCommandHandler,
  RepositoryChangeTicketStatusCommandHandler,
  RepositoryCloseTicketCommandHandler,
  RepositoryEditTicketCommandHandler,
  RepositoryGetTicketQueryHandler,
  RepositoryListTicketsQueryHandler,
  RepositoryOpenTicketCommandHandler,
} from "@xquare/supporter-core";
import type { TicketChannelRecord } from "../adapter/output/discord-ticket-channel-service";
import type { MongoDatabase } from "@xquare/database";
import { MongoTicketChannelStore } from "../adapter/output/mongo-ticket-channel-store";
import { MongoTicketMessageRepository } from "../adapter/output/mongo-ticket-message-repository";
import { MongoTicketRepository } from "../adapter/output/mongo-ticket-repository";

export type TicketRuntime = ReturnType<typeof createTicketRuntime>;

export function createTicketRuntime(database: MongoDatabase) {
  const ticketRepository = new MongoTicketRepository(database);
  const ticketChannelStore = new MongoTicketChannelStore(database);
  const ticketMessageRepository = new MongoTicketMessageRepository(database);
  const repositories = {
    commandRepository: ticketRepository,
    queryRepository: ticketRepository,
  };

  return {
    openTicket: new RepositoryOpenTicketCommandHandler(ticketRepository),
    assignTicket: new RepositoryAssignTicketCommandHandler(repositories),
    changeTicketStatus: new RepositoryChangeTicketStatusCommandHandler(
      repositories,
    ),
    closeTicket: new RepositoryCloseTicketCommandHandler(repositories),
    cancelTicket: new RepositoryCancelTicketCommandHandler(repositories),
    editTicket: new RepositoryEditTicketCommandHandler(repositories),
    getTicket: new RepositoryGetTicketQueryHandler(ticketRepository),
    listTickets: new RepositoryListTicketsQueryHandler(ticketRepository),
    nextIndex(): Promise<number> {
      return ticketChannelStore.nextIndex();
    },
    saveRecord(record: TicketChannelRecord): Promise<TicketChannelRecord> {
      return ticketChannelStore.saveRecord(record);
    },
    findByTicketId(ticketId: string): Promise<TicketChannelRecord | null> {
      return ticketChannelStore.findByTicketId(ticketId);
    },
    findByChannelId(channelId: string): Promise<TicketChannelRecord | null> {
      return ticketChannelStore.findByChannelId(channelId);
    },
    saveMessage: ticketMessageRepository.save.bind(ticketMessageRepository),
    markMessageDeleted:
      ticketMessageRepository.markDeleted.bind(ticketMessageRepository),
  };
};
