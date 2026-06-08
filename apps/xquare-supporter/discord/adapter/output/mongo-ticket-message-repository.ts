import type { MongoDatabase, MongoDocument } from "@xquare/database";

export type TicketMessageRecord = {
  ticketId: string;
  channelId: string;
  messageId: string;
  authorId: string;
  authorTag: string;
  content: string;
  attachmentUrls: string[];
  embedCount: number;
  createdAt: Date;
  editedAt?: Date;
  deletedAt?: Date;
};

type TicketMessageDocument = MongoDocument &
  TicketMessageRecord & {
    updatedAt: Date;
  };

/**
 * Persists conversation messages written in ticket channels.
 */
export class MongoTicketMessageRepository {
  constructor(private readonly database: MongoDatabase) {}

  async save(record: TicketMessageRecord): Promise<void> {
    await this.database
      .collection<TicketMessageDocument>("supporter_ticket_messages")
      .updateOne(
      {
        messageId: record.messageId,
      },
      {
        $set: {
          ...record,
          updatedAt: new Date(),
        },
      },
      {
        upsert: true,
      },
    );
  }

  async markDeleted(input: {
    ticketId: string;
    channelId: string;
    messageId: string;
    deletedAt: Date;
  }): Promise<void> {
    await this.database
      .collection<TicketMessageDocument>("supporter_ticket_messages")
      .updateOne(
        {
          messageId: input.messageId,
        },
        {
          $set: {
            ticketId: input.ticketId,
            channelId: input.channelId,
            messageId: input.messageId,
            deletedAt: input.deletedAt,
            updatedAt: new Date(),
          },
          $setOnInsert: {
            authorId: "unknown",
            authorTag: "unknown",
            content: "",
            attachmentUrls: [],
            embedCount: 0,
            createdAt: input.deletedAt,
          },
        },
        {
          upsert: true,
        },
      );
  }
}
