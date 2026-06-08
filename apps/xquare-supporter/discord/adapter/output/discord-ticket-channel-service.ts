import {
  ChannelType,
  type APIEmbed,
  type Guild,
  type GuildBasedChannel,
} from "discord.js";
import type {
  AnyTicket,
  TicketId,
} from "@xquare/supporter-core";
import type { DiscordTicketCategoryConfig } from "../../config/discord-config";

export type TicketChannelRecord = {
  ticketId: TicketId;
  index: number;
  channelId: string;
};

export type TicketChannelStore = {
  nextIndex(): Promise<number>;
  saveRecord(record: TicketChannelRecord): Promise<TicketChannelRecord>;
  findByTicketId(ticketId: TicketId): Promise<TicketChannelRecord | null>;
  findByChannelId(channelId: string): Promise<TicketChannelRecord | null>;
};

type EditableTicketChannel = {
  setName(name: string): Promise<unknown>;
  setParent(parentId: string): Promise<unknown>;
};

export function formatOpenTicketChannelName(
  record: Pick<TicketChannelRecord, "index" | "ticketId">,
): string {
  return `open-${record.index}-${record.ticketId}`;
}

export function formatClosedTicketChannelName(
  record: Pick<TicketChannelRecord, "index" | "ticketId">,
): string {
  return `close-${record.index}-${record.ticketId}`;
}

/**
 * Creates and moves Discord channels that represent ticket state.
 */
export class DiscordTicketChannelService {
  constructor(
    private readonly config: DiscordTicketCategoryConfig,
    private readonly store: TicketChannelStore,
  ) {}

  async openTicketChannel(
    guild: Guild,
    ticket: AnyTicket,
    initialMessage: {
      content?: string;
      embeds: APIEmbed[];
    },
  ): Promise<TicketChannelRecord> {
    const existingRecord = await this.store.findByTicketId(ticket._id);

    if (existingRecord) {
      return existingRecord;
    }

    const recordSeed = {
      ticketId: ticket._id,
      index: await this.store.nextIndex(),
    };
    const channel = await guild.channels.create({
      name: formatOpenTicketChannelName(recordSeed),
      type: ChannelType.GuildText,
      parent: this.config.openCategoryId,
      topic: `XQUARE support request ${ticket._id}`,
    });
    const record = await this.store.saveRecord({
      ...recordSeed,
      channelId: channel.id,
    });
    await channel.send(initialMessage);

    return record;
  }

  async closeTicketChannel(
    guild: Guild,
    ticketId: TicketId,
  ): Promise<TicketChannelRecord | null> {
    const record = await this.store.findByTicketId(ticketId);

    if (!record) {
      return null;
    }

    const channel = await guild.channels.fetch(record.channelId);

    if (!isEditableGuildChannel(channel)) {
      return record;
    }

    await channel.setName(formatClosedTicketChannelName(record));
    await channel.setParent(this.config.closedCategoryId);
    return record;
  }
}

function isEditableGuildChannel(
  channel: GuildBasedChannel | null,
): channel is GuildBasedChannel & EditableTicketChannel {
  return (
    channel !== null &&
    "setName" in channel &&
    typeof channel.setName === "function" &&
    "setParent" in channel &&
    typeof channel.setParent === "function"
  );
}
