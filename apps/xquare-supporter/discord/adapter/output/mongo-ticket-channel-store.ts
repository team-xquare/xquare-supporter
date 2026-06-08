import type { MongoDatabase, MongoDocument } from "@xquare/database";
import type {
  TicketChannelRecord,
  TicketChannelStore,
} from "./discord-ticket-channel-service";

type CounterDocument = MongoDocument & {
  _id: "ticket_channel_index";
  value: number;
  updatedAt: Date;
};

type TicketChannelDocument = MongoDocument &
  TicketChannelRecord & {
  updatedAt: Date;
};

/**
 * Persists Discord channel metadata for ticket channels.
 */
export class MongoTicketChannelStore implements TicketChannelStore {
  constructor(private readonly database: MongoDatabase) {}

  async nextIndex(): Promise<number> {
    const document = await this.database
      .collection<CounterDocument>("supporter_counters")
      .findOneAndUpdate(
      {
        _id: "ticket_channel_index",
      },
      {
        $inc: {
          value: 1,
        },
        $set: {
          updatedAt: new Date(),
        },
      },
      {
        upsert: true,
        returnDocument: "after",
      },
    );

    return readCounterValue(document);
  }

  async saveRecord(record: TicketChannelRecord): Promise<TicketChannelRecord> {
    await this.database
      .collection<TicketChannelDocument>("supporter_ticket_channels")
      .updateOne(
      {
        ticketId: record.ticketId,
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

    return record;
  }

  async findByTicketId(ticketId: string): Promise<TicketChannelRecord | null> {
    const document = await this.database
      .collection<TicketChannelDocument>("supporter_ticket_channels")
      .findOne({
        ticketId,
      });

    if (!isTicketChannelDocument(document)) {
      return null;
    }

    return toTicketChannelRecord(document);
  }

  async findByChannelId(channelId: string): Promise<TicketChannelRecord | null> {
    const document = await this.database
      .collection<TicketChannelDocument>("supporter_ticket_channels")
      .findOne({
        channelId,
      });

    if (!isTicketChannelDocument(document)) {
      return null;
    }

    return toTicketChannelRecord(document);
  }
}

function readCounterValue(document: unknown): number {
  if (typeof document !== "object" || document === null) {
    return 0;
  }

  const candidate = document as { value?: unknown };

  if (typeof candidate.value !== "number") {
    return 1;
  }

  return candidate.value;
}

function toTicketChannelRecord(
  document: TicketChannelDocument,
): TicketChannelRecord {
  return {
    ticketId: document.ticketId,
    index: document.index,
    channelId: document.channelId,
  };
}

function isTicketChannelDocument(
  document: unknown,
): document is TicketChannelDocument {
  if (typeof document !== "object" || document === null) {
    return false;
  }

  const candidate = document as Partial<TicketChannelDocument>;
  return (
    typeof candidate.ticketId === "string" &&
    typeof candidate.index === "number" &&
    typeof candidate.channelId === "string"
  );
}
